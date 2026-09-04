// Shared conversion-event dispatcher. Replit injects Umami on published
// website artifacts when Project Analytics is enabled. The dataLayer/gtag
// bridge remains available for future advertising analytics integrations.

export type AnalyticsEvent =
  | "apply_start"
  | "apply_submit"
  | "book_call_click"
  | "launchlab_email_submit"
  | "phone_click";

type AnalyticsValue = string | number | boolean;
type AnalyticsData = Record<string, AnalyticsValue>;

declare global {
  interface Window {
    umami?: {
      track(name: string, data?: AnalyticsData): void;
    };
    dataLayer?: Record<string, AnalyticsValue>[];
    gtag?: (...args: unknown[]) => void;
  }
}

export function track(event: AnalyticsEvent, params: AnalyticsData = {}) {
  try {
    if (typeof window === "undefined") return;

    window.umami?.track(event, params);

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
