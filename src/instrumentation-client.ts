// PostHog analytics. Off unless NEXT_PUBLIC_POSTHOG_KEY is set. Loaded after the page is idle so it never
// competes with first paint, and sent through /ingest on this domain (see next.config.ts) so blockers
// that match posthog.com don't drop it. Resume opens are recorded server-side in src/proxy.ts.
//
// Visiting any page with ?notrack sets a cookie that keeps this browser out of the numbers (both here and in
// the proxy); ?track clears it.
const key = process.env.NEXT_PUBLIC_POSTHOG_KEY;

if (key) {
  const q = new URLSearchParams(location.search);
  const year = 60 * 60 * 24 * 365;
  if (q.has("notrack")) document.cookie = `notrack=1; path=/; max-age=${year}; samesite=lax; secure`;
  else if (q.has("track")) document.cookie = "notrack=; path=/; max-age=0";
  const off = /(?:^|; )notrack=1/.test(document.cookie);

  const start = () =>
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
  if ("requestIdleCallback" in window) requestIdleCallback(start, { timeout: 3000 });
  else setTimeout(start, 1500);
}
