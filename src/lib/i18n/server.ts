import { notFound } from "next/navigation";
import { isLocale, LOCALES, type Locale, type LocalizedText } from "./config";
import { translations, type TranslationKey } from "./dictionary";

/** Validate the `[locale]` route param and return it, or trigger a 404. */
export function resolveLocale(value: string | undefined): Locale {
  if (!isLocale(value)) notFound();
  return value;
}

export function getTranslator(locale: Locale) {
  const table = translations[locale] as Record<string, string>;
  const fallback = translations.en as Record<string, string>;
  return (key: TranslationKey): string => table[key] ?? fallback[key] ?? key;
}

export function getPicker(locale: Locale) {
  return (input: LocalizedText | string | null | undefined): string => {
    if (!input) return "";
    if (typeof input === "string") return input;
    return input[locale] || input.en;
  };
}

export const allLocales = LOCALES;
