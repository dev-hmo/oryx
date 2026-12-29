"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X, Phone, MapPin, ChevronRight, Clock } from "lucide-react";
import { useI18n } from "@/lib/i18n/provider";
import { LOCALE_LABELS, type Locale } from "@/lib/i18n/config";
import { stripLocalePrefix, switchLocalePath } from "@/lib/i18n/paths";
import { site, telHref } from "@/content/site";
import { LocaleLink } from "./locale-link";

function LocaleSwitch() {
  const { locale, t } = useI18n();
  const pathname = usePathname() || "/";

  return (
    <div
      className="flex items-center gap-0.5 rounded-full border border-white/15 bg-white/5 p-0.5"
      role="group"
      aria-label={t("nav.language")}
    >
      {(Object.keys(LOCALE_LABELS) as Locale[]).map((value) => {
        const active = locale === value;
        return (
          <Link
            key={value}
            href={switchLocalePath(value, pathname)}
            hrefLang={value}
            lang={value}
            aria-current={active ? "true" : undefined}
            className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.12em] transition-colors ${
              active
                ? "bg-gold-500 text-white"
                : "text-white/65 hover:text-white"
            }`}
          >
            {LOCALE_LABELS[value]}
          </Link>
        );
      })}
    </div>
  );
}

export function SiteHeader() {
  const { t, pick, locale } = useI18n();
  const pathname = usePathname() || "/";
  const logicalPath = stripLocalePrefix(pathname);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    // Close the drawer after route changes (including language links).
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setOpen(false);
  }, [pathname]);

  const isActive = (href: string) =>
    href === "/" ? logicalPath === "/" : logicalPath.startsWith(href);

  return (
    <header className="sticky top-0 z-40 border-b border-navy-900/10 bg-ivory">
      {/* Ribbon */}
      <div className="bg-navy-950 text-white">
        <div className="container-site flex h-9 items-center justify-between gap-4 text-[11px]">
          <div className="flex min-w-0 items-center gap-5">
            <a
              href={telHref(site.phones[0])}
              className="hidden items-center gap-1.5 text-white/75 transition-colors hover:text-gold-300 sm:flex"
            >
              <Phone className="h-3 w-3" aria-hidden="true" />
              {site.phones[0]}
            </a>
            <span className="flex items-center gap-1.5 text-white/70">
              <MapPin className="h-3 w-3 text-gold-300" aria-hidden="true" />
              {locale === "my"
                ? "ရန်ကုန် · ကျောင်းဝင်း ၂ ခု"
                : "Yangon · 2 campuses"}
            </span>
            <span className="hidden items-center gap-1.5 text-white/60 lg:flex">
              <Clock className="h-3 w-3 text-gold-300" aria-hidden="true" />
              {pick(site.hours)}
            </span>
          </div>
          <LocaleSwitch />
        </div>
      </div>

      {/* Masthead */}
      <div className="container-site flex h-[4.75rem] items-center justify-between gap-4 2xl:gap-6">
        <LocaleLink
          href="/"
          className="group flex shrink-0 items-center gap-3"
          aria-label={locale === "my" ? "ORYX ပင်မစာမျက်နှာ" : "ORYX home"}
        >
          <span className="relative flex h-12 w-12 items-center justify-center overflow-hidden rounded-2xl bg-card shadow-[0_10px_24px_-14px_rgba(86,50,25,0.55)] ring-1 ring-navy-900/10 transition-transform duration-300 group-hover:-rotate-3">
            <Image
              src="/oryx-logo.png"
              alt="ORYX logo"
              fill
              sizes="48px"
              className="object-contain p-1.5"
              priority
            />
          </span>
          <span className="leading-tight">
            <span className="block font-display text-[1.4rem] font-semibold tracking-tight text-navy-950">
              ORYX
            </span>
            <span className="mt-0.5 block text-[9.5px] font-bold uppercase tracking-[0.18em] text-gold-700">
              {locale === "my"
                ? "ဟိုတယ်နှင့် ခရုဇ်သင်တန်းကျောင်း"
                : "Hospitality & Cruise Training"}
            </span>
          </span>
        </LocaleLink>

        <nav aria-label="Main" className="hidden items-center gap-0.5 xl:flex">
          {site.nav.map((item) => (
            <LocaleLink
              key={item.href}
              href={item.href}
              className={`whitespace-nowrap rounded-full px-2 py-2 text-xs font-semibold transition-colors 2xl:px-2.5 2xl:text-[13px] ${
                isActive(item.href)
                  ? "bg-card text-gold-700 shadow-sm ring-1 ring-navy-900/10"
                  : "text-navy-900/70 hover:bg-card/70 hover:text-navy-950"
              }`}
            >
              {t(item.key)}
            </LocaleLink>
          ))}
        </nav>

        <div className="hidden shrink-0 items-center gap-3 xl:flex">
          <LocaleLink
            href="/admission"
            className="btn btn-gold whitespace-nowrap !px-4 !py-2.5 !text-[11px] 2xl:!px-5 2xl:!text-xs"
          >
            {t("nav.applyNow")}
          </LocaleLink>
        </div>

        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-navy-900/15 bg-card text-navy-950 xl:hidden"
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
          className="fixed inset-x-0 bottom-0 top-[7rem] z-40 overflow-y-auto bg-ivory xl:hidden"
        >
          <nav aria-label="Mobile" className="container-site pb-28 pt-6">
            <ul className="space-y-1">
              {site.nav.map((item) => (
                <li key={item.href}>
                  <LocaleLink
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className={`flex items-center justify-between rounded-2xl px-4 py-3.5 text-base font-semibold ${
                      isActive(item.href)
                        ? "bg-card text-gold-700 shadow-sm ring-1 ring-navy-900/10"
                        : "text-navy-950 hover:bg-card/70"
                    }`}
                  >
                    {t(item.key)}
                    <ChevronRight className="h-4 w-4 text-gold-600" />
                  </LocaleLink>
                </li>
              ))}
            </ul>

            <div className="mt-6 space-y-3">
              <LocaleLink
                href="/admission"
                onClick={() => setOpen(false)}
                className="btn btn-gold w-full"
              >
                {t("nav.applyNow")}
              </LocaleLink>
              <a href={telHref(site.phones[0])} className="btn btn-outline w-full">
                <Phone className="h-4 w-4" aria-hidden="true" />
                {site.phones[0]}
              </a>
            </div>

            <div className="mt-8 rounded-3xl bg-navy-950 p-5 text-white">
              <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-gold-300">
                {t("nav.language")}
              </p>
              <div className="mt-3">
                <LocaleSwitch />
              </div>
              <p className="mt-4 flex items-center gap-2 text-xs text-white/60">
                <Clock className="h-3.5 w-3.5 text-gold-300" aria-hidden="true" />
                {pick(site.hours)}
              </p>
            </div>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
