import { localePath } from "@/lib/i18n/paths";
import type { Locale } from "@/lib/i18n/config";

/**
 * Canonical origin for the site. Set NEXT_PUBLIC_SITE_URL in Vercel (and local
 * .env) as soon as the custom domain is live, e.g. https://oryxhospitality.com
 */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://oryx-training-center.vercel.app"
).replace(/\/+$/, "");

export const SITE_NAME = "ORYX Hospitality & Cruise Ship Training Center";
export const SITE_SHORT_NAME = "ORYX Training Center";
export const SITE_LOGO = "/oryx-logo.png";

/** Fixed content revision date used for sitemap lastModified. Bump when content changes. */
export const CONTENT_UPDATED = new Date("2026-12-29T00:00:00.000Z");

export function absoluteUrl(locale: Locale, path: string): string {
  const localized = localePath(locale, path);
  if (localized === "/") return `${SITE_URL}/`;
  return `${SITE_URL}${localized}`;
}

/** hreflang map shared by metadata and sitemap entries. */
export function languageAlternates(path: string): Record<string, string> {
  const my = absoluteUrl("my", path);
  const en = absoluteUrl("en", path);
  return {
    my,
    en,
    "x-default": my,
  };
}
