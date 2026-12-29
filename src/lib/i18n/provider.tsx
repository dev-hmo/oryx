"use client";

import { createContext, useContext, useMemo } from "react";
import {
  LOCALE_LABELS,
  type Locale,
  type LocalizedText,
} from "./config";
import { translations, type TranslationKey } from "./dictionary";

type I18nContextValue = {
  locale: Locale;
  /** Kept for backwards compatibility; language is now changed via locale URLs. */
  setLocale: (locale: Locale) => void;
  toggleLocale: () => void;
  t: (key: TranslationKey) => string;
  pick: (value: LocalizedText | string | undefined | null) => string;
  label: string;
};

const I18nContext = createContext<I18nContextValue | null>(null);

export function LocaleProvider({
  initialLocale = "my",
  children,
}: {
  initialLocale?: Locale;
  children: React.ReactNode;
}) {
  const locale = initialLocale;

  const value = useMemo<I18nContextValue>(() => {
    const table = translations[locale] as Record<string, string>;
    const fallback = translations.en as Record<string, string>;

    return {
      locale,
      // Language switching is done with real links to /en/... so the server
      // renders the correct language on first paint.
      setLocale: () => undefined,
      toggleLocale: () => undefined,
      t: (key: TranslationKey) => table[key] ?? fallback[key] ?? key,
      pick: (input) => {
        if (!input) return "";
        if (typeof input === "string") return input;
        return input[locale] || input.en;
      },
      label: LOCALE_LABELS[locale],
    };
  }, [locale]);

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const context = useContext(I18nContext);
  if (!context) {
    throw new Error("useI18n must be used inside <LocaleProvider>");
  }
  return context;
}
