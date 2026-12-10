const CONSENT_STORAGE_KEY = "portfolio-cookie-consent";
const GA_SCRIPT_ID = "ga4-gtag-script";

export type CookieConsentValue = "accepted" | "rejected" | null;

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export function getMeasurementId(): string | undefined {
  const id = import.meta.env.VITE_GA_MEASUREMENT_ID?.trim();
  return id || undefined;
}

export function getCookieConsent(): CookieConsentValue {
  try {
    const value = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    if (value === "accepted" || value === "rejected") {
      return value;
    }
    return null;
  } catch {
    return null;
  }
}

export function setCookieConsent(value: Exclude<CookieConsentValue, null>) {
  try {
    window.localStorage.setItem(CONSENT_STORAGE_KEY, value);
  } catch {
    // Ignore storage errors in restricted environments
  }

  if (value === "accepted") {
    initGoogleAnalytics();
  } else {
    disableGoogleAnalytics();
  }
}

export function initGoogleAnalytics() {
  const measurementId = getMeasurementId();
  if (!measurementId || typeof window === "undefined") {
    return;
  }

  (window as unknown as Record<string, unknown>)[
    `ga-disable-${measurementId}`
  ] = false;

  if (!document.getElementById(GA_SCRIPT_ID)) {
    const script = document.createElement("script");
    script.id = GA_SCRIPT_ID;
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(measurementId)}`;
    document.head.appendChild(script);
  }

  window.dataLayer = window.dataLayer || [];
  if (!window.gtag) {
    window.gtag = function gtag(...args: unknown[]) {
      window.dataLayer?.push(args);
    };
    window.gtag("js", new Date());
    window.gtag("config", measurementId, {
      anonymize_ip: true,
      send_page_view: false,
    });
  }
}

export function disableGoogleAnalytics() {
  const measurementId = getMeasurementId();
  if (!measurementId || typeof window === "undefined") {
    return;
  }
  (window as unknown as Record<string, unknown>)[
    `ga-disable-${measurementId}`
  ] = true;
}

export function trackPageView(path: string) {
  const measurementId = getMeasurementId();
  if (
    !measurementId ||
    getCookieConsent() !== "accepted" ||
    typeof window === "undefined"
  ) {
    return;
  }

  if (!window.gtag) {
    initGoogleAnalytics();
  }

  window.gtag?.("event", "page_view", {
    page_path: path,
    page_title: document.title,
    page_location: window.location.href,
  });
}
