"use client";

import Link from "next/link";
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

export function ContactView() {
  const { t, pick } = useI18n();

  return (
    <>
      <PageHero
        eyebrow={t("contact.hero.eyebrow")}
        title={t("contact.hero.title")}
        subtitle={t("contact.hero.subtitle")}
      />

      <Section>
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <h2 className="font-display text-2xl text-navy-900">
              {t("contact.info.title")}
            </h2>
            <GoldRule className="mt-4" />
            <p className="mt-4 text-sm leading-relaxed text-charcoal/65">
              {t("contact.info.body")}
            </p>

            <div className="mt-7 space-y-4">
              <div className="card-lux rounded-sm p-5">
                <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.14em] text-gold-700">
                  <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                  {t("contact.phone.title")}
                </div>
                <ul className="mt-3 space-y-2">
                  {site.phones.map((phone) => (
                    <li key={phone}>
                      <a
                        href={telHref(phone)}
                        className="text-lg font-semibold text-navy-900 transition-colors hover:text-gold-700"
                      >
                        {phone}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="card-lux rounded-sm p-5">
                <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.14em] text-gold-700">
                  <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                  {t("contact.messaging.title")}
                </div>
                <p className="mt-3 text-lg font-semibold text-navy-900">{site.viber}</p>
                <div className="mt-3 flex flex-wrap gap-3">
                  <a
                    href={viberHref()}
                    className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.08em] text-navy-900 underline underline-offset-4 hover:text-gold-700"
                  >
                    <Smartphone className="h-3.5 w-3.5" aria-hidden="true" />
                    Viber
                  </a>
                  <a
                    href={whatsappHref()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.08em] text-navy-900 underline underline-offset-4 hover:text-gold-700"
                  >
                    <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                    WhatsApp
                  </a>
                </div>
              </div>

              <div className="card-lux rounded-sm p-5">
                <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.14em] text-gold-700">
                  <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                  {t("contact.address.title")}
                </div>
                <p className="mt-3 text-sm leading-relaxed text-charcoal/75">
                  {pick(site.address)}
                </p>
                <a
                  href={site.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold text-navy-900 underline underline-offset-4 hover:text-gold-700"
                >
                  {t("common.openMap")}
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          <div className="rounded-sm border border-navy-900/10 bg-white p-6 sm:p-8">
            <h2 className="font-display text-2xl text-navy-900">
              {t("contact.form.title")}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-charcoal/65">
              {t("contact.form.subtitle")}
            </p>
            <div className="mt-6">
              <InquiryForm />
            </div>
          </div>
        </div>
      </Section>

      <Section className="border-t border-navy-900/5 bg-ivory-dark/60">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2 className="font-display text-2xl text-navy-900">{t("contact.map.title")}</h2>
            <p className="mt-2 max-w-xl text-sm text-charcoal/65">{t("contact.map.note")}</p>
          </div>
          <Link
            href="/campus"
            className="inline-flex items-center gap-2 text-sm font-bold text-navy-900 hover:text-gold-700"
          >
            {t("nav.campus")}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
        <div className="mt-6 overflow-hidden rounded-sm border border-navy-900/10">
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
