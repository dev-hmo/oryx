"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X, Phone, MapPin, ChevronRight } from "lucide-react";
import { useI18n } from "@/lib/i18n/provider";
import { LOCALE_LABELS, type Locale } from "@/lib/i18n/config";
import { site, telHref } from "@/content/site";

function LocaleSwitch() {
  const { locale, setLocale, t } = useI18n();

  return (
    <div
      className="flex items-center gap-1"
      role="group"
      aria-label={t("nav.language")}
    >
      {(Object.keys(LOCALE_LABELS) as Locale[]).map((value) => (
        <button
          key={value}
          type="button"
          onClick={() => setLocale(value)}
          aria-pressed={locale === value}
          lang={value}
          className={`rounded-sm px-2 py-1 text-[11px] font-bold uppercase tracking-wider transition-colors ${
            locale === value
              ? "bg-gold-500 text-navy-950"
              : "text-white/70 hover:text-white"
          }`}
        >
          {LOCALE_LABELS[value]}
        </button>
      ))}
    </div>
  );
}

export function SiteHeader() {
  const { t } = useI18n();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-40 border-b border-black/5 bg-white/95 backdrop-blur-sm">
      {/* Utility bar */}
      <div className="bg-navy-950 text-white">
        <div className="container-site flex h-9 items-center justify-between gap-4 text-[11px]">
          <div className="flex min-w-0 items-center gap-4">
            <a
              href={telHref(site.phones[0])}
              className="hidden items-center gap-1.5 text-white/70 transition-colors hover:text-gold-300 sm:flex"
            >
              <Phone className="h-3 w-3" aria-hidden="true" />
              {site.phones[0]}
            </a>
            <span className="hidden items-center gap-1.5 text-white/60 md:flex">
              <MapPin className="h-3 w-3" aria-hidden="true" />
              {t("home.hero.fact1Value")}
            </span>
          </div>
          <LocaleSwitch />
        </div>
      </div>

      {/* Main bar */}
      <div className="container-site flex h-[4.5rem] items-center justify-between gap-6">
        <Link href="/" className="flex shrink-0 items-center gap-3" aria-label="ORYX home">
          <span className="relative h-11 w-11 overflow-hidden rounded-sm bg-white ring-1 ring-navy-900/10">
            <Image
              src="/oryx-logo.png"
              alt="ORYX logo"
              fill
              sizes="44px"
              className="object-contain p-1"
              priority
            />
          </span>
          <span className="leading-tight">
            <span className="block font-display text-lg tracking-wide text-navy-900">
              ORYX
            </span>
            <span className="block text-[10px] font-semibold uppercase tracking-[0.16em] text-charcoal/50">
              Hospitality &amp; Cruise Training
            </span>
          </span>
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
          {site.nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`rounded-sm px-3 py-2 text-[13px] font-semibold transition-colors ${
                isActive(item.href)
                  ? "text-gold-700"
                  : "text-navy-900/75 hover:text-navy-900"
              }`}
            >
              {t(item.key)}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Link href="/admission" className="btn btn-gold !py-2.5 !text-xs">
            {t("nav.applyNow")}
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-navy-900/15 text-navy-900 lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? t("nav.closeMenu") : t("nav.openMenu")}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile menu */}
      {open ? (
        <div
          id="mobile-menu"
          className="fixed inset-x-0 bottom-0 top-[6.75rem] z-40 overflow-y-auto bg-white lg:hidden"
        >
          <nav aria-label="Mobile" className="container-site py-6">
            <ul className="divide-y divide-black/5">
              {site.nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className={`flex items-center justify-between py-3.5 text-base font-semibold ${
                      isActive(item.href) ? "text-gold-700" : "text-navy-900"
                    }`}
                  >
                    {t(item.key)}
                    <ChevronRight className="h-4 w-4 text-charcoal/30" />
                  </Link>
                </li>
              ))}
            </ul>

            <div className="mt-6 space-y-3">
              <Link
                href="/admission"
                onClick={() => setOpen(false)}
                className="btn btn-gold w-full"
              >
                {t("nav.applyNow")}
              </Link>
              <a href={telHref(site.phones[0])} className="btn btn-outline w-full">
                <Phone className="h-4 w-4" aria-hidden="true" />
                {site.phones[0]}
              </a>
            </div>

            <div className="mt-8 rounded-sm bg-navy-950 p-4 text-white">
              <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-gold-300">
                {t("nav.language")}
              </p>
              <div className="mt-2">
                <LocaleSwitch />
              </div>
            </div>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
