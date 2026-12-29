"use client";

import { ArrowRight, Compass, Eye, HeartHandshake, MapPin, Target } from "lucide-react";
import { useI18n } from "@/lib/i18n/provider";
import { sitePhotos } from "@/content/media";
import { site } from "@/content/site";
import { LocaleLink } from "@/components/site/locale-link";
import { Photo } from "@/components/site/photo";
import {
  CheckItem,
  CtaBand,
  GoldRule,
  Section,
  SectionHeading,
} from "@/components/site/ui";

export function AboutView() {
  const { t, pick } = useI18n();

  const values = [
    { icon: Target, title: t("about.values.item1Title"), body: t("about.values.item1Desc") },
    { icon: HeartHandshake, title: t("about.values.item2Title"), body: t("about.values.item2Desc") },
    { icon: Compass, title: t("about.values.item3Title"), body: t("about.values.item3Desc") },
    { icon: Eye, title: t("about.values.item4Title"), body: t("about.values.item4Desc") },
  ];

  const steps = [
    ["01", t("about.approach.step1Title"), t("about.approach.step1Desc")],
    ["02", t("about.approach.step2Title"), t("about.approach.step2Desc")],
    ["03", t("about.approach.step3Title"), t("about.approach.step3Desc")],
    ["04", t("about.approach.step4Title"), t("about.approach.step4Desc")],
  ];

  return (
    <>
      <header className="bg-paper relative overflow-hidden border-b border-navy-900/10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-20 -top-24 h-80 w-80 rounded-full border border-gold-500/25 bg-gold-100/40"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-12 left-1/2 hidden select-none font-display text-[14rem] font-semibold leading-none text-navy-950/[0.04] lg:block"
        >
          ORYX
        </span>
        <div className="container-site relative grid gap-12 py-14 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:py-20">
          <div>
            <p className="eyebrow">{t("about.hero.eyebrow")}</p>
            <h1 className="mt-5 max-w-2xl heading-balance font-display text-[2.05rem] font-semibold leading-[1.08] tracking-tight text-navy-950 sm:text-[2.5rem] lg:text-[3.05rem]">
              {t("about.hero.title")}
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-charcoal/70 lg:text-lg">
              {t("about.hero.subtitle")}
            </p>
            <GoldRule className="mt-7" />
          </div>
          <div className="relative mx-auto w-full max-w-sm lg:max-w-md">
            <div
              aria-hidden="true"
              className="arch-frame absolute -right-3 -top-3 hidden h-full w-full border border-gold-400/50 sm:block"
            />
            <div className="arch-frame relative aspect-[4/5] overflow-hidden bg-navy-950 shadow-warm">
              <Photo
                src={sitePhotos.aboutHero.src}
                alt={pick(sitePhotos.aboutHero.alt)}
                label={t("common.photoPlaceholder")}
                priority
                sizes="(min-width: 1024px) 40vw, 100vw"
              />
            </div>
          </div>
        </div>
      </header>

      <Section>
        <div className="grid gap-10 lg:grid-cols-[0.75fr_1.25fr]">
          <div>
            <SectionHeading
              eyebrow={t("about.hero.eyebrow")}
              title={t("about.intro.title")}
            />
          </div>
          <div className="space-y-5 text-[15px] leading-relaxed text-charcoal/75 lg:border-l lg:border-navy-900/10 lg:pl-10">
            <p className="font-display text-xl leading-relaxed text-navy-950">
              {t("about.intro.body1")}
            </p>
            <p>{t("about.intro.body2")}</p>
            <p>{t("about.intro.body3")}</p>
          </div>
        </div>
      </Section>

      <Section className="border-y border-navy-900/10 bg-ivory-dark/60">
        <div className="grid gap-5 md:grid-cols-2">
          <article className="relative overflow-hidden rounded-[2rem] bg-navy-950 p-8 text-ivory shadow-warm sm:p-10">
            <span
              aria-hidden="true"
              className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-gold-500/20 blur-2xl"
            />
            <span className="relative inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 text-gold-300">
              <Eye className="h-6 w-6" aria-hidden="true" />
            </span>
            <h2 className="relative mt-6 font-display text-3xl font-semibold text-ivory">
              {t("about.vision.title")}
            </h2>
            <p className="relative mt-4 leading-relaxed text-ivory/70">
              {t("about.vision.body")}
            </p>
          </article>
          <article className="rounded-[2rem] border border-navy-900/10 bg-card p-8 shadow-warm sm:p-10">
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gold-100 text-gold-700">
              <Target className="h-6 w-6" aria-hidden="true" />
            </span>
            <h2 className="mt-6 font-display text-3xl font-semibold text-navy-950">
              {t("about.mission.title")}
            </h2>
            <ul className="mt-5 space-y-3.5">
              <CheckItem>{t("about.mission.body1")}</CheckItem>
              <CheckItem>{t("about.mission.body2")}</CheckItem>
            </ul>
          </article>
        </div>
      </Section>

      <Section>
        <SectionHeading
          eyebrow={t("about.values.eyebrow")}
          title={t("about.values.title")}
          subtitle={t("about.values.subtitle")}
        />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((value, index) => (
            <div
              key={value.title}
              className="relative overflow-hidden rounded-[1.75rem] border border-navy-900/10 bg-card p-6"
            >
              <span
                aria-hidden="true"
                className="absolute right-5 top-4 font-display text-4xl font-semibold leading-none text-gold-200/80"
              >
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-gold-100 text-gold-700">
                <value.icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className="mt-5 font-display text-xl font-semibold leading-snug text-navy-950">
                {value.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-charcoal/70">
                {value.body}
              </p>
            </div>
          ))}
        </div>
      </Section>

      <section className="relative overflow-hidden bg-navy-950 py-16 text-ivory sm:py-20 lg:py-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-20 bottom-0 h-96 w-96 rounded-full bg-gold-500/15 blur-3xl"
        />
        <div className="container-site relative">
          <SectionHeading
            eyebrow={t("about.approach.eyebrow")}
            title={t("about.approach.title")}
            subtitle={t("about.approach.subtitle")}
            light
          />
          <ol className="mt-14 grid gap-10 md:grid-cols-2 lg:grid-cols-4">
            {steps.map(([number, title, body]) => (
              <li key={number} className="relative border-t border-white/15 pt-8">
                <span
                  aria-hidden="true"
                  className="absolute -top-[7px] left-0 h-3.5 w-3.5 rounded-full border-2 border-gold-400 bg-navy-950"
                />
                <span className="font-display text-5xl font-semibold leading-none text-outline-warm">
                  {number}
                </span>
                <h3 className="mt-4 font-display text-xl font-semibold text-ivory">
                  {title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ivory/65">{body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <Section>
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading
              eyebrow={t("campus.two.eyebrow")}
              title={t("about.location.title")}
            />
            <p className="mt-6 leading-relaxed text-charcoal/75">
              {t("about.location.body")}
            </p>
            <p className="mt-3 leading-relaxed text-charcoal/75">
              {t("campus.two.body")}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={site.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-navy"
              >
                <MapPin className="h-4 w-4" aria-hidden="true" />
                {t("common.openMap")}
              </a>
              <LocaleLink href="/campus" className="btn btn-outline">
                {t("nav.campus")}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </LocaleLink>
            </div>
          </div>
          <div className="overflow-hidden rounded-[2rem] border border-navy-900/10 bg-card shadow-warm">
            <iframe
              src={site.mapEmbedUrl}
              title={t("contact.map.title")}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-[320px] w-full"
            />
            <p className="border-t border-navy-900/10 p-4 text-xs text-charcoal/60">
              {pick(site.address)}
            </p>
          </div>
        </div>
      </Section>

      <CtaBand
        eyebrow={t("home.cta.eyebrow")}
        title={t("home.cta.title")}
        body={t("home.cta.subtitle")}
        primaryLabel={t("common.applyNow")}
        primaryHref="/admission"
        secondaryLabel={t("common.contactUs")}
        secondaryHref="/contact"
      />
    </>
  );
}
