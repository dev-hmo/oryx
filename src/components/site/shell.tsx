"use client";

import { usePathname } from "next/navigation";
import { LocaleProvider } from "@/lib/i18n/provider";
import { SiteHeader } from "./header";
import { SiteFooter } from "./footer";

export function SiteShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <LocaleProvider>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-sm focus:bg-navy-900 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to content
      </a>
      <SiteHeader />
      <main id="main-content" key={pathname} className="min-h-[60vh]">
        {children}
      </main>
      <SiteFooter />
    </LocaleProvider>
  );
}
