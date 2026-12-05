"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Compass, Eye, HeartHandshake, MapPin, Target } from "lucide-react";
import { useI18n } from "@/lib/i18n/provider";
import { illustrativeImages, site } from "@/content/site";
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
      <header className="bg-paper">
        <div className="container-site grid gap-10 py-14 lg:grid-cols-[1fr_0.9fr] lg:items-center lg:py-20">
          <div>
            <p className="eyebrow">{t("about.hero.eyebrow")}</p>
            <h1 className="mt-5 font-display text-4xl leading-[1.14] text-navy-900 sm:text-5xl">
              {t("about.hero.title")}
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-charcoal/70">
              {t("about.hero.subtitle")}
            </p>
            <GoldRule className="mt-7" />
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-sm bg-navy-100">
            <Image
              src={illustrativeImages.about}
              alt={t("about.hero.title")}
              fill
              priority
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </header>

      <Section>
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr]">
          <SectionHeading
            eyebrow={t("about.hero.eyebrow")}
            title={t("about.intro.title")}
          />
          <div className="space-y-4 text-[15px] leading-relaxed text-charcoal/75">
            <p>{t("about.intro.body1")}</p>
            <p>{t("about.intro.body2")}</p>
            <p>{t("about.intro.body3")}</p>
          </div>
        </div>
      </Section>

      <Section className="border-y border-navy-900/5 bg-ivory-dark/60">
        <div className="grid gap-6 md:grid-cols-2">
          <article className="card-lux rounded-sm p-7">
            <Eye className="h-6 w-6 text-gold-600" aria-hidden="true" />
            <h2 className="mt-4 font-display text-2xl text-navy-900">
              {t("about.vision.title")}
            </h2>
            <p className="mt-3 leading-relaxed text-charcoal/70">
              {t("about.vision.body")}
            </p>
          </article>
          <article className="card-lux rounded-sm p-7">
            <Target className="h-6 w-6 text-gold-600" aria-hidden="true" />
            <h2 className="mt-4 font-display text-2xl text-navy-900">
              {t("about.mission.title")}
            </h2>
            <ul className="mt-4 space-y-3">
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
          align="center"
        />
        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((value) => (
            <div key={value.title} className="border-t border-navy-900/10 pt-5">
              <value.icon className="h-6 w-6 text-gold-600" aria-hidden="true" />
              <h3 className="mt-3 font-display text-lg leading-snug text-navy-900">
                {value.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-charcoal/70">
                {value.body}
              </p>
            </div>
          ))}
        </div>
      </Section>

      <section className="bg-navy-950 py-16 text-white sm:py-20">
        <div className="container-site">
          <SectionHeading
            eyebrow={t("about.approach.eyebrow")}
            title={t("about.approach.title")}
            subtitle={t("about.approach.subtitle")}
            light
          />
          <ol className="mt-12 grid gap-px overflow-hidden rounded-sm border border-white/10 bg-white/10 md:grid-cols-2 lg:grid-cols-4">
            {steps.map(([number, title, body]) => (
              <li key={number} className="bg-navy-950 p-6">
                <span className="font-display text-3xl text-gold-400">{number}</span>
                <h3 className="mt-3 font-display text-lg">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/60">{body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <Section>
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div>
            <SectionHeading
              eyebrow={t("campus.hero.eyebrow")}
              title={t("about.location.title")}
            />
            <p className="mt-5 leading-relaxed text-charcoal/75">
              {t("about.location.body")}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={site.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-navy"
              >
                <MapPin className="h-4 w-4" aria-hidden="true" />
                {t("common.openMap")}
              </a>
              <Link href="/campus" className="btn btn-outline">
                {t("nav.campus")}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
          <div className="overflow-hidden rounded-sm border border-navy-900/10">
            <iframe
              src={site.mapEmbedUrl}
              title={t("contact.map.title")}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-[300px] w-full"
            />
            <p className="bg-white p-3 text-xs text-charcoal/55">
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
