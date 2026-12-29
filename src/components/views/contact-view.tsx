"use client";

import {
  ArrowRight,
  MapPin,
  MessageCircle,
  Phone,
  Smartphone,
} from "lucide-react";
import { useI18n } from "@/lib/i18n/provider";
import { site, telHref, viberHref, whatsappHref } from "@/content/site";
import { InquiryForm } from "@/components/site/inquiry-form";
import { GoldRule, PageHero, Section } from "@/components/site/ui";
import { LocaleLink } from "@/components/site/locale-link";

export function ContactView() {
  const { t, pick } = useI18n();

  return (
    <>
      <PageHero
        eyebrow={t("contact.hero.eyebrow")}
        title={t("contact.hero.title")}
        subtitle={t("contact.hero.subtitle")}
        breadcrumbs={[
          { name: t("nav.home"), href: "/" },
          { name: t("nav.contact") },
        ]}
      />

      <Section>
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <h2 className="font-display text-2xl font-semibold text-navy-950 sm:text-3xl">
              {t("contact.info.title")}
            </h2>
            <GoldRule className="mt-4" />
            <p className="mt-4 text-sm leading-relaxed text-charcoal/65">
              {t("contact.info.body")}
            </p>

            <div className="mt-7 overflow-hidden rounded-[1.75rem] border border-navy-900/10 bg-card">
              <div className="p-6">
                <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.14em] text-gold-700">
                  <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-gold-100">
                    <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  {t("contact.phone.title")}
                </div>
                <ul className="mt-4 space-y-2">
                  {site.phones.map((phone) => (
                    <li key={phone}>
                      <a
                        href={telHref(phone)}
                        className="font-display text-2xl font-semibold text-navy-950 transition-colors hover:text-gold-700"
                      >
                        {phone}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border-t border-navy-900/10 p-6">
                <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.14em] text-gold-700">
                  <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-gold-100">
                    <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  {t("contact.messaging.title")}
                </div>
                <p className="mt-4 font-display text-2xl font-semibold text-navy-950">
                  {site.viber}
                </p>
                <div className="mt-3 flex flex-wrap gap-3">
                  <a
                    href={viberHref()}
                    className="inline-flex items-center gap-1.5 rounded-full bg-navy-950 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.08em] text-ivory transition-colors hover:bg-gold-600"
                  >
                    <Smartphone className="h-3.5 w-3.5" aria-hidden="true" />
                    Viber
                  </a>
                  <a
                    href={whatsappHref()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-navy-900/20 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.08em] text-navy-950 transition-colors hover:border-gold-500 hover:text-gold-700"
                  >
                    <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                    WhatsApp
                  </a>
                </div>
              </div>

              <div className="border-t border-navy-900/10 p-6">
                <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.14em] text-gold-700">
                  <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-gold-100">
                    <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  {t("contact.address.title")}
                </div>
                <p className="mt-4 text-sm leading-relaxed text-charcoal/75">
                  {pick(site.address)}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-charcoal/60">
                  {t("campus.second.status")}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-charcoal/60">
                  {pick(site.hours)}
                </p>
                <a
                  href={site.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-gold-700 underline underline-offset-4 hover:text-gold-800"
                >
                  {t("common.openMap")}
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          <div className="rounded-[2rem] border border-navy-900/10 bg-card p-6 shadow-warm sm:p-9">
            <h2 className="font-display text-2xl font-semibold text-navy-950 sm:text-3xl">
              {t("contact.form.title")}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-charcoal/65">
              {t("contact.form.subtitle")}
            </p>
            <div className="mt-7">
              <InquiryForm />
            </div>
          </div>
        </div>
      </Section>

      <Section className="border-y border-navy-900/10 bg-ivory-dark/60">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2 className="font-display text-2xl font-semibold text-navy-950 sm:text-3xl">
              {t("contact.map.title")}
            </h2>
            <p className="mt-2 max-w-xl text-sm text-charcoal/65">
              {t("contact.map.note")}
            </p>
          </div>
          <LocaleLink
            href="/campus"
            className="inline-flex items-center gap-2 rounded-full border border-navy-900/20 px-4 py-2 text-sm font-bold text-navy-950 transition-colors hover:border-gold-500 hover:text-gold-700"
          >
            {t("nav.campus")}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </LocaleLink>
        </div>
        <div className="mt-7 overflow-hidden rounded-[2rem] border border-navy-900/10 bg-card shadow-warm">
          <iframe
            src={site.mapEmbedUrl}
            title={t("contact.map.title")}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="h-[340px] w-full"
          />
        </div>
      </Section>
    </>
  );
}
