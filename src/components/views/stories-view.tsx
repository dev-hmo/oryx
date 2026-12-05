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
      />

      <Section>
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <div className="flex items-center gap-2 text-gold-700">
              <ShieldCheck className="h-5 w-5" aria-hidden="true" />
              <span className="text-xs font-bold uppercase tracking-[0.14em]">
                {t("stories.policy.title")}
              </span>
            </div>
            <p className="mt-4 leading-relaxed text-charcoal/75">{t("stories.policy.body")}</p>
          </div>

          <div className="rounded-sm border border-navy-900/10 bg-ivory-dark/60 p-8 text-center sm:p-12">
            <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-white">
              <Quote className="h-6 w-6 text-gold-600" aria-hidden="true" />
            </span>
            <h2 className="mt-5 font-display text-2xl text-navy-900">
              {t("stories.empty.title")}
            </h2>
            <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-charcoal/70">
              {t("stories.empty.body")}
            </p>
            <p className="mt-6 inline-flex rounded-sm bg-white px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-charcoal/45">
              {t("news.status.draft")}
            </p>
          </div>
        </div>

        <div className="mt-10">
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
