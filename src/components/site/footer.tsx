"use client";

import Image from "next/image";
import Link from "next/link";
import { Phone, MapPin, MessageCircle, ArrowUpRight } from "lucide-react";
import { useI18n } from "@/lib/i18n/provider";
import { site, telHref, whatsappHref, viberHref } from "@/content/site";
import { courses } from "@/content/courses";

export function SiteFooter() {
  const { t, pick } = useI18n();
  const year = new Date().getFullYear();

  return (
    <footer className="bg-navy-950 text-white">
      <div className="container-site grid gap-12 py-14 sm:grid-cols-2 lg:grid-cols-[1.4fr_0.8fr_1fr_1.1fr]">
        <div>
          <div className="flex items-center gap-3">
            <span className="relative h-12 w-12 overflow-hidden rounded-sm bg-white">
              <Image
                src="/oryx-logo.png"
                alt="ORYX logo"
                fill
                sizes="48px"
                className="object-contain p-1"
              />
            </span>
            <span>
              <span className="block font-display text-xl tracking-wide">ORYX</span>
              <span className="block text-[10px] font-semibold uppercase tracking-[0.16em] text-white/45">
                Hospitality &amp; Cruise Training
              </span>
            </span>
          </div>
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-white/60">
            {t("footer.tagline")}
          </p>
          <p className="mt-4 text-xs leading-relaxed text-white/40">
            {t("footer.disclaimer")}
          </p>
        </div>

        <div>
          <h2 className="text-xs font-bold uppercase tracking-[0.16em] text-gold-300">
            {t("footer.explore")}
          </h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            {site.nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-white/60 transition-colors hover:text-white"
                >
                  {t(item.key)}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/admission"
                className="text-white/60 transition-colors hover:text-white"
              >
                {t("nav.admission")}
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="text-xs font-bold uppercase tracking-[0.16em] text-gold-300">
            {t("footer.programs")}
          </h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            {courses.slice(0, 6).map((course) => (
              <li key={course.slug}>
                <Link
                  href={`/courses/${course.slug}`}
                  className="text-white/60 transition-colors hover:text-white"
                >
                  {pick(course.title)}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-xs font-bold uppercase tracking-[0.16em] text-gold-300">
            {t("footer.contact")}
          </h2>
          <ul className="mt-4 space-y-3.5 text-sm">
            <li className="flex items-start gap-2.5">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" aria-hidden="true" />
              <span className="space-y-1">
                {site.phones.map((phone) => (
                  <a
                    key={phone}
                    href={telHref(phone)}
                    className="block text-white/65 transition-colors hover:text-white"
                  >
                    {phone}
                  </a>
                ))}
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <MessageCircle
                className="mt-0.5 h-4 w-4 shrink-0 text-gold-400"
                aria-hidden="true"
              />
              <span className="space-y-1">
                <a
                  href={viberHref()}
                  className="block text-white/65 transition-colors hover:text-white"
                >
                  Viber: {site.viber}
                </a>
                <a
                  href={whatsappHref()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block text-white/65 transition-colors hover:text-white"
                >
                  WhatsApp: {site.whatsapp}
                </a>
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" aria-hidden="true" />
              <a
                href={site.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-start gap-1 text-white/65 transition-colors hover:text-white"
              >
                {pick(site.address)}
                <ArrowUpRight className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-site flex flex-col items-start justify-between gap-3 py-5 text-[11px] text-white/40 sm:flex-row sm:items-center">
          <p>
            © {year} ORYX Hospitality &amp; Cruise Ship Training Center.{" "}
            {t("footer.rights")}
          </p>
          <div className="flex items-center gap-4">
            <Link href="/contact" className="transition-colors hover:text-white/70">
              {t("nav.contact")}
            </Link>
            <Link href="/admin/login" className="transition-colors hover:text-white/70">
              {t("footer.admin")}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
