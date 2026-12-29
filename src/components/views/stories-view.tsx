"use client";

import { Quote, ShieldCheck } from "lucide-react";
import { useI18n } from "@/lib/i18n/provider";
import { CtaBand, Notice, PageHero, Section } from "@/components/site/ui";

export function StoriesView() {
  const { t } = useI18n();

  return (
    <>
      <PageHero
        eyebrow={t("stories.hero.eyebrow")}
        title={t("stories.hero.title")}
        subtitle={t("stories.hero.subtitle")}
        breadcrumbs={[
          { name: t("nav.home"), href: "/" },
          { name: t("stories.hero.eyebrow") },
        ]}
      />

      <Section>
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="rounded-[2rem] bg-navy-950 p-8 text-ivory sm:p-10">
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 text-gold-300">
              <ShieldCheck className="h-6 w-6" aria-hidden="true" />
            </span>
            <h2 className="mt-5 font-display text-2xl font-semibold text-ivory">
              {t("stories.policy.title")}
            </h2>
            <p className="mt-4 leading-relaxed text-ivory/70">
              {t("stories.policy.body")}
            </p>
          </div>

          <div className="relative overflow-hidden rounded-[2rem] border border-gold-300/60 bg-gold-50 p-8 text-center sm:p-12">
            <Quote
              className="absolute -right-4 -top-4 h-28 w-28 text-gold-200/70"
              aria-hidden="true"
            />
            <span className="relative mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-card shadow-sm">
              <Quote className="h-6 w-6 text-gold-600" aria-hidden="true" />
            </span>
            <h2 className="relative mt-5 font-display text-2xl font-semibold text-navy-950 sm:text-3xl">
              {t("stories.empty.title")}
            </h2>
            <p className="relative mx-auto mt-3 max-w-md text-sm leading-relaxed text-charcoal/70">
              {t("stories.empty.body")}
            </p>
            <p className="relative mt-6 inline-flex rounded-full bg-card px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-[0.12em] text-charcoal/45">
              {t("news.status.draft")}
            </p>
          </div>
        </div>

        <div className="mt-8">
          <Notice title={t("common.verifiedNote")}>{t("home.stories.note")}</Notice>
        </div>
      </Section>

      <CtaBand
        eyebrow={t("stories.hero.eyebrow")}
        title={t("stories.cta.title")}
        body={t("stories.cta.body")}
        primaryLabel={t("stories.cta.button")}
        primaryHref="/contact"
        secondaryLabel={t("common.applyNow")}
        secondaryHref="/admission"
      />
    </>
  );
}
