import { useEffect } from "react";
import { useRouter } from "next/router";
import type { PostHog } from "posthog-js";
import { analyticsEnabled, postHogProjectToken } from "~/lib/analytics";

let client: Promise<PostHog> | undefined;

// Loads and starts PostHog once; init captures the landing pageview.
const loadPostHog = () =>
  (client ??= import("posthog-js").then(({ default: posthog }) => {
    posthog.init(postHogProjectToken, {
      api_host: "https://eu.i.posthog.com",
    });
    return posthog;
  }));

/** Starts PostHog when the page is idle so it stays off the first render, and tracks route changes. */
const PostHogAnalytics = () => {
  const router = useRouter();

  useEffect(() => {
    if (!analyticsEnabled) return;

    const start = () => void loadPostHog();
    const idle =
      typeof requestIdleCallback === "function"
        ? requestIdleCallback(start, { timeout: 4000 })
        : window.setTimeout(start, 2000);

    const trackPageview = () =>
      void loadPostHog().then((posthog) => posthog.capture("$pageview"));
    router.events.on("routeChangeComplete", trackPageview);

    return () => {
      if (typeof cancelIdleCallback === "function") cancelIdleCallback(idle);
      else window.clearTimeout(idle);
      router.events.off("routeChangeComplete", trackPageview);
    };
  }, [router.events]);

  return null;
};

export default PostHogAnalytics;
