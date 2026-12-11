// Named PostHog events. Does nothing when analytics are off or PostHog hasn't loaded yet
// (it starts once the page is idle; see src/instrumentation-client.ts).
export function track(event: string, props?: Record<string, string | number | boolean>) {
  if (!process.env.NEXT_PUBLIC_POSTHOG_KEY) return;
  import("posthog-js").then(({ default: posthog }) => {
    if (posthog.__loaded) posthog.capture(event, props);
  });
}
