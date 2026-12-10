import { useEffect } from "react";

type PageMetaOptions = {
  title: string;
  description: string;
  path?: string;
  noIndex?: boolean;
};

const DEFAULT_SITE_URL = "https://tiagosantos.dev";

function getSiteUrl(): string {
  const configured = import.meta.env.VITE_SITE_URL?.trim();
  if (configured) {
    return configured.replace(/\/+$/, "");
  }
  if (typeof window !== "undefined" && window.location.origin) {
    return window.location.origin;
  }
  return DEFAULT_SITE_URL;
}

function upsertMeta(attr: "name" | "property", key: string, content: string) {
  let el = document.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

function upsertCanonical(href: string) {
  let link = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!link) {
    link = document.createElement("link");
    link.setAttribute("rel", "canonical");
    document.head.appendChild(link);
  }
  link.setAttribute("href", href);
}

export function usePageMeta({
  title,
  description,
  path = "/",
  noIndex = false,
}: PageMetaOptions) {
  useEffect(() => {
    const siteUrl = getSiteUrl();
    const normalizedPath = path.startsWith("/") ? path : `/${path}`;
    const fullUrl = `${siteUrl}${normalizedPath}`;
    const ogImage = `${siteUrl}/og-image.png`;

    document.title = title;
    upsertMeta("name", "description", description);
    upsertMeta("name", "robots", noIndex ? "noindex, nofollow" : "index, follow");

    upsertMeta("property", "og:title", title);
    upsertMeta("property", "og:description", description);
    upsertMeta("property", "og:url", fullUrl);
    upsertMeta("property", "og:image", ogImage);

    upsertMeta("name", "twitter:title", title);
    upsertMeta("name", "twitter:description", description);
    upsertMeta("name", "twitter:image", ogImage);

    upsertCanonical(fullUrl);
  }, [title, description, path, noIndex]);
}
