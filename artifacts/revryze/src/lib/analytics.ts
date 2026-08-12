// Lightweight analytics event dispatcher.
//
// Fires distinct conversion events: apply_start, apply_submit,
// book_call_click, launchlab_email_submit, phone_click.
//
// TODO: No GA4 / retargeting pixel is installed yet. When one is added to
// index.html (site-wide via the shared layout), these events will flow into
// gtag/dataLayer automatically. Until then they are queued on dataLayer and
// logged in dev.

export type AnalyticsEvent =
  | "apply_start"
  | "apply_submit"
  | "book_call_click"
  | "launchlab_email_submit"
  | "phone_click";

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
    gtag?: (...args: unknown[]) => void;
  }
}

export function track(event: AnalyticsEvent, params: Record<string, unknown> = {}) {
  try {
    if (typeof window === "undefined") return;
    if (typeof window.gtag === "function") {
      window.gtag("event", event, params);
    } else {
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({ event, ...params });
    }
    if (import.meta.env.DEV) {
      // eslint-disable-next-line no-console
      console.debug("[analytics]", event, params);
    }
  } catch {
    // Analytics must never break the page.
  }
}
