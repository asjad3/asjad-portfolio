import { NextResponse, type NextFetchEvent, type NextRequest } from "next/server";

// /resume is a PDF, so no page script runs when someone opens it. This records each open in PostHog from the
// server instead, after the response has gone out. Any query string is kept on the event, so a link like
// /resume?via=acme in an application shows which one was opened. Link previews (Slack, LinkedIn, mail
// scanners) are recorded as resume_previewed, which usually means someone pasted the link somewhere.

const key = process.env.NEXT_PUBLIC_POSTHOG_KEY;
const host = process.env.NEXT_PUBLIC_POSTHOG_REGION === "eu" ? "https://eu.i.posthog.com" : "https://us.i.posthog.com";

const BOT =
  /bot\b|slack|facebookexternalhit|^whatsapp|googleimageproxy|google-|preview|crawl|spider|scan|curl|wget|python|go-http|java\/|node-fetch|undici|axios|headless|lighthouse/i;

export function proxy(req: NextRequest, event: NextFetchEvent) {
  const skip =
    !key ||
    req.method !== "GET" ||
    req.headers.has("range") || // the PDF viewer's follow-up chunk requests
    req.headers.get("sec-purpose")?.includes("prefetch") ||
    req.cookies.get("notrack")?.value === "1";
  if (!skip) event.waitUntil(capture(req).catch(() => {}));
  return NextResponse.next();
}

async function capture(req: NextRequest) {
  const ua = req.headers.get("user-agent") ?? "";
  const referrer = req.headers.get("referer");
  const bot = !ua || BOT.test(ua);

  // the browser's PostHog id, so an open after browsing the site joins that visit
  let id: string | undefined;
  try {
    id = JSON.parse(req.cookies.get(`ph_${key}_posthog`)?.value ?? "{}").distinct_id;
  } catch {}

  const query = Object.fromEntries([...req.nextUrl.searchParams].slice(0, 10).map(([k, v]) => [k, v.slice(0, 200)]));

  await fetch(`${host}/i/v0/e/`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({
      api_key: key,
      event: bot ? "resume_previewed" : "resume_opened",
      distinct_id: id ?? crypto.randomUUID(),
      timestamp: new Date().toISOString(),
      properties: {
        ...query,
        $current_url: req.nextUrl.href,
        $pathname: req.nextUrl.pathname,
        $host: req.nextUrl.host,
        $referrer: referrer ?? "$direct",
        $referring_domain: (referrer && URL.parse(referrer)?.host) || "$direct",
        $raw_user_agent: ua,
        $ip: req.headers.get("x-forwarded-for")?.split(",")[0].trim(),
        $lib: "server",
        ...(id ? {} : { $process_person_profile: false }),
      },
    }),
  });
}

export const config = { matcher: ["/resume", "/resume.pdf"] };
