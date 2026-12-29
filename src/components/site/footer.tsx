"use client";

import Image from "next/image";
import Link from "next/link";
import { Phone, MapPin, MessageCircle, ArrowUpRight, Clock } from "lucide-react";
import { useI18n } from "@/lib/i18n/provider";
import { site, campuses, telHref, whatsappHref, viberHref } from "@/content/site";
import { courses } from "@/content/courses";
import { LocaleLink } from "./locale-link";

export function SiteFooter() {
  const { t, pick } = useI18n();
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-navy-950 text-ivory">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-0 h-96 w-96 rounded-full bg-gold-500/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-24 h-80 w-80 rounded-full bg-navy-500/25 blur-3xl"
      />

      <div className="container-site relative pt-16 lg:pt-20">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_0.7fr_0.95fr_1.05fr]">
          <div>
            <div className="flex items-center gap-3">
              <span className="relative h-13 w-13 overflow-hidden rounded-2xl bg-card p-1">
                <Image
                  src="/oryx-logo.png"
                  alt="ORYX logo"
                  fill
                  sizes="52px"
                  className="object-contain p-1"
                />
              </span>
              <span>
                <span className="block font-display text-2xl font-semibold tracking-tight">
                  ORYX
                </span>
                <span className="block text-[9.5px] font-bold uppercase tracking-[0.18em] text-gold-300">
                  Hospitality &amp; Cruise Training
                </span>
              </span>
            </div>
            <p className="mt-6 max-w-sm font-display text-2xl leading-snug text-ivory">
              {t("footer.tagline")}
            </p>
            <p className="mt-4 max-w-xs text-xs leading-relaxed text-white/45">
              {t("footer.disclaimer")}
            </p>
            <a
              href={telHref(site.phones[0])}
              className="mt-7 inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/5 px-4 py-2.5 text-sm font-semibold text-ivory transition-colors hover:border-gold-400/60 hover:text-gold-200"
            >
              <Phone className="h-4 w-4 text-gold-300" aria-hidden="true" />
              {site.phones[0]}
            </a>
          </div>

          <div>
            <h2 className="text-[10px] font-bold uppercase tracking-[0.2em] text-gold-300">
              {t("footer.explore")}
            </h2>
            <ul className="mt-5 space-y-3 text-sm">
              {site.nav.map((item) => (
                <li key={item.href}>
                  <LocaleLink
                    href={item.href}
                    className="text-white/65 transition-colors hover:text-white"
                  >
                    {t(item.key)}
                  </LocaleLink>
                </li>
              ))}
              <li>
                <LocaleLink
                  href="/admission"
                  className="text-white/65 transition-colors hover:text-white"
                >
                  {t("nav.admission")}
                </LocaleLink>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-[10px] font-bold uppercase tracking-[0.2em] text-gold-300">
              {t("footer.programs")}
            </h2>
            <ul className="mt-5 space-y-3 text-sm">
              {courses.slice(0, 7).map((course) => (
                <li key={course.slug}>
                  <LocaleLink
                    href={`/courses/${course.slug}`}
                    className="text-white/65 transition-colors hover:text-white"
                  >
                    {pick(course.title)}
                  </LocaleLink>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-[10px] font-bold uppercase tracking-[0.2em] text-gold-300">
              {t("footer.contact")}
            </h2>
            <ul className="mt-5 space-y-4 text-sm">
              <li className="flex items-start gap-2.5">
                <MessageCircle
                  className="mt-0.5 h-4 w-4 shrink-0 text-gold-300"
                  aria-hidden="true"
                />
                <span className="space-y-1.5">
                  <a
                    href={viberHref()}
                    className="block text-white/70 transition-colors hover:text-white"
                  >
                    Viber: {site.viber}
                  </a>
                  <a
                    href={whatsappHref()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block text-white/70 transition-colors hover:text-white"
                  >
                    WhatsApp: {site.whatsapp}
                  </a>
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-gold-300"
                  aria-hidden="true"
                />
                <span className="space-y-2">
                  {campuses.map((campus) =>
                    campus.mapUrl ? (
                      <a
                        key={campus.id}
                        href={campus.mapUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-start gap-1 text-white/70 transition-colors hover:text-white"
                      >
                        {pick(campus.address)}
                        <ArrowUpRight
                          className="mt-0.5 h-3.5 w-3.5 shrink-0"
                          aria-hidden="true"
                        />
                      </a>
                    ) : (
                      <span key={campus.id} className="block text-white/50">
                        {pick(campus.name)} — {pick(campus.address)}
                      </span>
                    )
                  )}
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock
                  className="mt-0.5 h-4 w-4 shrink-0 text-gold-300"
                  aria-hidden="true"
                />
                <span className="text-white/70">{pick(site.hours)}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Oversized decorative wordmark */}
        <div
          aria-hidden="true"
          className="mt-14 select-none overflow-hidden border-t border-white/10 pt-8"
        >
          <p className="font-display text-[26vw] font-semibold leading-[0.72] tracking-tight text-white/[0.06] lg:text-[13rem]">
            ORYX
          </p>
        </div>

        <div className="flex flex-col items-start justify-between gap-3 border-t border-white/10 py-6 text-[11px] text-white/45 sm:flex-row sm:items-center">
          <p>
            © {year} ORYX Hospitality &amp; Cruise Ship Training Center.{" "}
            {t("footer.rights")}
          </p>
          <div className="flex items-center gap-5">
            <LocaleLink
              href="/contact"
              className="transition-colors hover:text-white/80"
            >
              {t("nav.contact")}
            </LocaleLink>
            <Link
              href="/admin/login"
              className="transition-colors hover:text-white/80"
            >
              {t("footer.admin")}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
