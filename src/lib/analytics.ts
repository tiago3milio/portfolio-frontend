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
  if (typeof window === "undefined") {
    return null;
  }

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
  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(CONSENT_STORAGE_KEY, value);
    } catch (error) {
      console.warn("Não foi possível guardar o consentimento de cookies.", error);
    }
  }

  try {
    if (value === "accepted") {
      initGoogleAnalytics();
    } else {
      disableGoogleAnalytics();
    }
  } catch (error) {
    console.warn("Não foi possível aplicar o consentimento analítico.", error);
  }
}

export function initGoogleAnalytics() {
  const measurementId = getMeasurementId();
  if (!measurementId || typeof window === "undefined") {
    return;
  }

  try {
    (window as unknown as Record<string, unknown>)[
      `ga-disable-${measurementId}`
    ] = false;

    if (
      typeof document !== "undefined" &&
      !document.getElementById(GA_SCRIPT_ID)
    ) {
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
    }

    window.gtag("js", new Date());
    window.gtag("config", measurementId, {
      anonymize_ip: true,
      send_page_view: false,
    });
  } catch (error) {
    console.warn("Não foi possível inicializar o Google Analytics.", error);
  }
}

export function disableGoogleAnalytics() {
  const measurementId = getMeasurementId();
  if (!measurementId || typeof window === "undefined") {
    return;
  }

  try {
    (window as unknown as Record<string, unknown>)[
      `ga-disable-${measurementId}`
    ] = true;
  } catch (error) {
    console.warn("Não foi possível desativar o Google Analytics.", error);
  }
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

  try {
    if (!window.gtag) {
      initGoogleAnalytics();
    }

    window.gtag?.("event", "page_view", {
      page_path: path,
      page_title: typeof document !== "undefined" ? document.title : "",
      page_location: window.location.href,
    });
  } catch (error) {
    console.warn("Não foi possível enviar o evento analítico.", error);
  }
}
