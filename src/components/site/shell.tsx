"use client";

import { LocaleProvider, useI18n } from "@/lib/i18n/provider";
import type { Locale } from "@/lib/i18n/config";
import { SiteHeader } from "./header";
import { SiteFooter } from "./footer";
import { MobileCta } from "./mobile-cta";

function ShellChrome({ children }: { children: React.ReactNode }) {
  const { locale } = useI18n();

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-navy-950 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-ivory"
      >
        {locale === "my" ? "အဓိကအကြောင်းအရာသို့ သွားရန်" : "Skip to content"}
      </a>
      <SiteHeader />
      <main id="main-content" className="min-h-[60vh] pb-16 lg:pb-0">
        {children}
      </main>
      <SiteFooter />
      <MobileCta />
    </>
  );
}

export function SiteShell({
  initialLocale = "my",
  children,
}: {
  initialLocale?: Locale;
  children: React.ReactNode;
}) {
  return (
    <LocaleProvider initialLocale={initialLocale}>
      <ShellChrome>{children}</ShellChrome>
    </LocaleProvider>
  );
}
