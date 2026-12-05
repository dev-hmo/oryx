"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  ChefHat,
  Clock3,
  MapPin,
  Sparkles,
  UtensilsCrossed,
} from "lucide-react";
import { useI18n } from "@/lib/i18n/provider";
import { illustrativeImages, site } from "@/content/site";
import { CtaBand, Notice, PageHero, Section, SectionHeading } from "@/components/site/ui";

export function CampusView() {
  const { t, pick } = useI18n();

  const facilities = [
    { icon: BookOpen, title: t("campus.facility1.title"), body: t("campus.facility1.body") },
    { icon: UtensilsCrossed, title: t("campus.facility2.title"), body: t("campus.facility2.body") },
    { icon: ChefHat, title: t("campus.facility3.title"), body: t("campus.facility3.body") },
    { icon: Sparkles, title: t("campus.facility4.title"), body: t("campus.facility4.body") },
  ];

  return (
    <>
      <PageHero
        eyebrow={t("campus.hero.eyebrow")}
        title={t("campus.hero.title")}
        subtitle={t("campus.hero.subtitle")}
      />

      <Section>
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <div className="relative aspect-[5/4] overflow-hidden rounded-sm bg-navy-100">
            <Image
              src={illustrativeImages.about}
              alt={t("campus.hero.title")}
              fill
              sizes="(min-width: 1024px) 48vw, 100vw"
              className="object-cover"
            />
            <div className="absolute bottom-4 left-4 rounded-sm bg-navy-950/90 px-4 py-3 text-white">
              <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.12em] text-gold-300">
                <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                {t("campus.location.title")}
              </p>
            </div>
          </div>

          <div>
            <SectionHeading
              eyebrow={t("campus.location.eyebrow")}
              title={t("campus.location.title")}
            />
            <p className="mt-5 leading-relaxed text-charcoal/75">
              {t("campus.location.body")}
            </p>
            <dl className="mt-6 space-y-3 text-sm">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-600" aria-hidden="true" />
                <div>
                  <dt className="text-[10px] font-bold uppercase tracking-[0.12em] text-charcoal/45">
                    {t("common.address")}
                  </dt>
                  <dd className="mt-0.5 text-charcoal/75">{pick(site.address)}</dd>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Clock3 className="mt-0.5 h-4 w-4 shrink-0 text-gold-600" aria-hidden="true" />
                <div>
                  <dt className="text-[10px] font-bold uppercase tracking-[0.12em] text-charcoal/45">
                    {t("campus.cta.title")}
                  </dt>
                  <dd className="mt-0.5 text-charcoal/75">{t("campus.cta.body")}</dd>
                </div>
              </div>
            </dl>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={site.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-navy"
              >
                {t("common.openMap")}
              </a>
              <Link href="/contact" className="btn btn-outline">
                {t("campus.cta.button")}
              </Link>
            </div>
          </div>
        </div>
      </Section>

      <Section className="border-y border-navy-900/5 bg-ivory-dark/60">
        <SectionHeading
          eyebrow={t("campus.facilities.eyebrow")}
          title={t("campus.facilities.title")}
          subtitle={t("campus.facilities.subtitle")}
        />
        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          {facilities.map((facility) => (
            <article key={facility.title} className="card-lux rounded-sm p-6">
              <facility.icon className="h-6 w-6 text-gold-600" aria-hidden="true" />
              <h3 className="mt-4 font-display text-xl text-navy-900">{facility.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-charcoal/70">{facility.body}</p>
            </article>
          ))}
        </div>
        <div className="mt-8">
          <Notice title={t("common.placeholder")}>{t("campus.facilities.note")}</Notice>
        </div>
      </Section>

      <Section>
        <div className="overflow-hidden rounded-sm border border-navy-900/10">
          <iframe
            src={site.mapEmbedUrl}
            title={t("contact.map.title")}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="h-[360px] w-full"
          />
          <div className="flex flex-col items-start justify-between gap-4 bg-white p-5 sm:flex-row sm:items-center">
            <p className="text-sm text-charcoal/70">{pick(site.address)}</p>
            <a
              href={site.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-bold text-navy-900 hover:text-gold-700"
            >
              {t("common.openMap")}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
        <p className="mt-3 text-xs leading-relaxed text-charcoal/50">
          {t("contact.map.note")}
        </p>
      </Section>

      <CtaBand
        eyebrow={t("campus.facilities.eyebrow")}
        title={t("campus.cta.title")}
        body={t("campus.cta.body")}
        primaryLabel={t("campus.cta.button")}
        primaryHref="/contact"
        secondaryLabel={t("common.applyNow")}
        secondaryHref="/admission"
      />
    </>
  );
}
