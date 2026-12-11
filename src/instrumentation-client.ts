// Analytics, both loaded after the page is idle so they never compete with first paint.
//
// PostHog: off unless NEXT_PUBLIC_POSTHOG_KEY is set. Sent through /ingest on this domain (see next.config.ts)
// so blockers that match posthog.com don't drop it. Resume opens are recorded server-side in src/proxy.ts.
//
// Apollo website visitors: off unless NEXT_PUBLIC_APOLLO_APP_ID is set (the appId in the snippet from Apollo's
// Website visitors settings). It matches visits to companies by IP.
//
// Visiting any page with ?notrack sets a cookie that keeps this browser out of both (and out of the proxy);
// ?track clears it.
const key = process.env.NEXT_PUBLIC_POSTHOG_KEY;
const apollo = process.env.NEXT_PUBLIC_APOLLO_APP_ID;

const q = new URLSearchParams(location.search);
if (q.has("notrack")) document.cookie = `notrack=1; path=/; max-age=${60 * 60 * 24 * 365}; samesite=lax; secure`;
else if (q.has("track")) document.cookie = "notrack=; path=/; max-age=0";
const off = /(?:^|; )notrack=1/.test(document.cookie);

function startPosthog(key: string) {
  import("posthog-js").then(({ default: posthog }) => {
    posthog.init(key, {
      api_host: "/ingest",
      ui_host: process.env.NEXT_PUBLIC_POSTHOG_REGION === "eu" ? "https://eu.posthog.com" : "https://us.posthog.com",
      defaults: "2026-08-30",
      opt_out_capturing_by_default: off,
    });

    // links that leave the site, sent with a beacon so the event survives the page unloading
    addEventListener(
      "click",
      (e) => {
        const a = (e.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
        if (!a || !/^https?:$/.test(a.protocol) || a.host === location.host) return;
        posthog.capture(
          "link_clicked",
          { url: a.href, text: a.textContent?.replace("↗", "").trim().slice(0, 80), page: location.pathname },
          { transport: "sendBeacon" },
        );
      },
      true,
    );
  });
}

function startApollo(appId: string) {
  const s = document.createElement("script");
  s.src = "https://assets.apollo.io/micro/website-tracker/tracker.iife.js";
  s.async = true;
  s.onload = () => (window as unknown as { trackingFunctions?: { onLoad(o: { appId: string }): void } }).trackingFunctions?.onLoad({ appId });
  document.head.appendChild(s);
}

function start() {
  if (key) startPosthog(key);
  if (apollo && !off) startApollo(apollo);
}

if (key || apollo) {
  if ("requestIdleCallback" in window) requestIdleCallback(start, { timeout: 3000 });
  else setTimeout(start, 1500);
}
