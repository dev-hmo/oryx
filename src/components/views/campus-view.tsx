"use client";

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
import { sitePhotos } from "@/content/media";
import { campuses, site } from "@/content/site";
import { LocaleLink } from "@/components/site/locale-link";
import { Photo } from "@/components/site/photo";
import {
  CtaBand,
  Notice,
  PageHero,
  Section,
  SectionHeading,
} from "@/components/site/ui";

export function CampusView() {
  const { t, pick } = useI18n();

  const facilities = [
    { icon: BookOpen, title: t("campus.facility1.title"), body: t("campus.facility1.body") },
    { icon: UtensilsCrossed, title: t("campus.facility2.title"), body: t("campus.facility2.body") },
    { icon: ChefHat, title: t("campus.facility3.title"), body: t("campus.facility3.body") },
    { icon: Sparkles, title: t("campus.facility4.title"), body: t("campus.facility4.body") },
  ];

  const mainCampus = campuses[0];

  return (
    <>
      <PageHero
        eyebrow={t("campus.hero.eyebrow")}
        title={t("campus.hero.title")}
        subtitle={t("campus.hero.subtitle")}
        breadcrumbs={[
          { name: t("nav.home"), href: "/" },
          { name: t("nav.campus") },
        ]}
      />

      {/* Two campuses */}
      <Section>
        <SectionHeading
          eyebrow={t("campus.two.eyebrow")}
          title={t("campus.two.title")}
          subtitle={t("campus.two.body")}
        />
        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {campuses.map((campus, index) => {
            const photo = index === 0 ? sitePhotos.campusMain : sitePhotos.campusSecond;
            return (
              <article
                key={campus.id}
                className="flex flex-col overflow-hidden rounded-[2rem] border border-navy-900/10 bg-card shadow-warm"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-navy-950">
                  <Photo
                    src={photo.src}
                    alt={pick(photo.alt)}
                    label={t("common.photoPlaceholder")}
                    sizes="(min-width: 1024px) 48vw, 100vw"
                  />
                  <span className="absolute left-5 top-5 z-10 rounded-full bg-gold-600 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-white">
                    {index === 0 ? t("campus.main.badge") : t("campus.second.badge")}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-6 sm:p-8">
                  <h2 className="font-display text-2xl font-semibold text-navy-950 sm:text-3xl">
                    {pick(campus.name)}
                  </h2>
                  <p className="mt-3 flex items-start gap-2 text-sm leading-relaxed text-charcoal/75">
                    <MapPin
                      className="mt-0.5 h-4 w-4 shrink-0 text-gold-600"
                      aria-hidden="true"
                    />
                    {pick(campus.address)}
                  </p>
                  {!campus.addressConfirmed ? (
                    <p className="mt-3 rounded-2xl bg-gold-50 px-4 py-3 text-sm leading-relaxed text-charcoal/65">
                      {t("campus.second.status")}
                    </p>
                  ) : null}
                  <div className="mt-6 flex flex-wrap gap-3">
                    {campus.mapUrl ? (
                      <a
                        href={campus.mapUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-navy !px-5 !py-2.5 !text-xs"
                      >
                        {t("common.openMap")}
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    ) : null}
                    <LocaleLink
                      href="/contact"
                      className="btn btn-outline !px-5 !py-2.5 !text-xs"
                    >
                      {t("nav.contact")}
                    </LocaleLink>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Opening hours */}
        <div className="mt-8 flex flex-col gap-4 rounded-[2rem] bg-navy-950 p-6 text-ivory sm:flex-row sm:items-center sm:gap-6 sm:p-8">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gold-500 text-white">
            <Clock3 className="h-5 w-5" aria-hidden="true" />
          </span>
          <div>
            <h2 className="font-display text-xl font-semibold text-ivory">
              {t("campus.hours.title")}
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-ivory/70">
              {t("campus.hours.body")}
            </p>
          </div>
        </div>
      </Section>

      <Section className="border-y border-navy-900/10 bg-ivory-dark/60">
        <SectionHeading
          eyebrow={t("campus.facilities.eyebrow")}
          title={t("campus.facilities.title")}
          subtitle={t("campus.facilities.subtitle")}
        />
        <div className="mt-10 grid gap-5 sm:grid-cols-2">
          {facilities.map((facility, index) => (
            <article
              key={facility.title}
              className={`rounded-[1.75rem] border p-6 sm:p-7 ${
                index % 2 === 1
                  ? "border-gold-300/60 bg-gold-50/70"
                  : "border-navy-900/10 bg-card"
              }`}
            >
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-navy-950 text-gold-300">
                <facility.icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className="mt-5 font-display text-xl font-semibold text-navy-950">
                {facility.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-charcoal/70">
                {facility.body}
              </p>
            </article>
          ))}
        </div>
        <div className="mt-8">
          <Notice title={t("common.verifiedNote")}>{t("campus.facilities.note")}</Notice>
        </div>
      </Section>

      <Section>
        <div className="overflow-hidden rounded-[2rem] border border-navy-900/10 bg-card shadow-warm">
          <iframe
            src={mainCampus.mapEmbedUrl ?? site.mapEmbedUrl}
            title={t("contact.map.title")}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="h-[360px] w-full"
          />
          <div className="flex flex-col items-start justify-between gap-4 border-t border-navy-900/10 p-5 sm:flex-row sm:items-center sm:px-7">
            <p className="text-sm text-charcoal/70">{pick(site.address)}</p>
            <a
              href={site.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-bold text-navy-950 hover:text-gold-700"
            >
              {t("common.openMap")}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
        <p className="mt-4 text-xs leading-relaxed text-charcoal/55">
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
