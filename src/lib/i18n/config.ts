export const LOCALES = ["en", "my"] as const;

export type Locale = (typeof LOCALES)[number];

export const LOCALE_LABELS: Record<Locale, string> = {
  en: "EN",
  my: "မြန်မာ",
};

export const LOCALE_NAMES: Record<Locale, string> = {
  en: "English",
  my: "Myanmar",
};

export function isLocale(value: string | null | undefined): value is Locale {
  return value === "en" || value === "my";
}

export type LocalizedText = {
  en: string;
  my: string;
};
