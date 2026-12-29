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
        breadcrumbs={[
          { name: t("nav.home"), href: "/" },
          { name: t("news.hero.eyebrow") },
        ]}
      />

      <Section>
        <Notice title={t("common.verifiedNote")}>{t("news.notice")}</Notice>

        <div className="mt-8 space-y-5">
          {items.map(([date, title, excerpt], index) => (
            <article
              key={title}
              className="grid gap-4 rounded-[1.75rem] border border-navy-900/10 bg-card p-6 shadow-warm sm:grid-cols-[auto_1fr] sm:gap-8 sm:p-8"
            >
              <div className="flex items-start gap-4 sm:flex-col sm:gap-3">
                <span className="font-display text-5xl font-semibold leading-none text-gold-300">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-gold-50 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.1em] text-gold-700">
                  <CalendarDays className="h-3 w-3" aria-hidden="true" />
                  {date}
                </span>
              </div>
              <div>
                <h2 className="font-display text-2xl font-semibold leading-snug text-navy-950">
                  {title}
                </h2>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-charcoal/70">
                  {excerpt}
                </p>
                <p className="mt-4 text-[10px] font-bold uppercase tracking-[0.12em] text-charcoal/45">
                  {t("news.status.draft")}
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
