"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import {
  LOCALE_LABELS,
  isLocale,
  type Locale,
  type LocalizedText,
} from "./config";
import { translations, type TranslationKey } from "./dictionary";

const STORAGE_KEY = "oryx-locale";

type I18nContextValue = {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  toggleLocale: () => void;
  t: (key: TranslationKey) => string;
  pick: (value: LocalizedText | string | undefined | null) => string;
  label: string;
};

const I18nContext = createContext<I18nContextValue | null>(null);

export function LocaleProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("en");

  useEffect(() => {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (isLocale(saved)) {
      // Restore the visitor's saved language after hydration.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setLocaleState(saved);
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dataset.locale = locale;
  }, [locale]);

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Storage can be unavailable in private browsing; the session still works.
    }
  }, []);

  const toggleLocale = useCallback(() => {
    setLocaleState((current) => {
      const next: Locale = current === "en" ? "my" : "en";
      try {
        window.localStorage.setItem(STORAGE_KEY, next);
      } catch {
        // Ignore storage errors.
      }
      return next;
    });
  }, []);

  const value = useMemo<I18nContextValue>(() => {
    const table = translations[locale] as Record<string, string>;
    const fallback = translations.en as Record<string, string>;

    return {
      locale,
      setLocale,
      toggleLocale,
      t: (key: TranslationKey) => table[key] ?? fallback[key] ?? key,
      pick: (input) => {
        if (!input) return "";
        if (typeof input === "string") return input;
        return input[locale] || input.en;
      },
      label: LOCALE_LABELS[locale],
    };
  }, [locale, setLocale, toggleLocale]);

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const context = useContext(I18nContext);
  if (!context) {
    throw new Error("useI18n must be used inside <LocaleProvider>");
  }
  return context;
}
