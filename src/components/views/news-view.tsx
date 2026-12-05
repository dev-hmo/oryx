"use client";

import { CalendarDays } from "lucide-react";
import { useI18n } from "@/lib/i18n/provider";
import { CtaBand, Notice, PageHero, Section } from "@/components/site/ui";

export function NewsView() {
  const { t } = useI18n();

  const items = [
    [t("news.item1.date"), t("news.item1.title"), t("news.item1.excerpt")],
    [t("news.item2.date"), t("news.item2.title"), t("news.item2.excerpt")],
    [t("news.item3.date"), t("news.item3.title"), t("news.item3.excerpt")],
  ];

  return (
    <>
      <PageHero
        eyebrow={t("news.hero.eyebrow")}
        title={t("news.hero.title")}
        subtitle={t("news.hero.subtitle")}
      />

      <Section>
        <Notice title={t("common.placeholder")}>{t("news.notice")}</Notice>

        <div className="mt-8 divide-y divide-navy-900/10 border-y border-navy-900/10">
          {items.map(([date, title, excerpt]) => (
            <article key={title} className="grid gap-4 py-7 sm:grid-cols-[12rem_1fr]">
              <div>
                <p className="flex items-center gap-2 text-xs font-semibold text-charcoal/50">
                  <CalendarDays className="h-4 w-4 text-gold-600" aria-hidden="true" />
                  {date}
                </p>
                <p className="mt-2 inline-flex rounded-sm bg-gold-50 px-2 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-gold-700">
                  {t("news.status.draft")}
                </p>
              </div>
              <div>
                <h2 className="font-display text-2xl leading-snug text-navy-900">
                  {title}
                </h2>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-charcoal/70">
                  {excerpt}
                </p>
              </div>
            </article>
          ))}
        </div>
      </Section>

      <CtaBand
        eyebrow={t("news.hero.eyebrow")}
        title={t("news.cta.title")}
        body={t("news.cta.body")}
        primaryLabel={t("news.cta.button")}
        primaryHref="/contact"
        secondaryLabel={t("common.applyNow")}
        secondaryHref="/admission"
      />
    </>
  );
}
