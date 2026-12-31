"use client";

import { Quote, ShieldCheck } from "lucide-react";
import { useI18n } from "@/lib/i18n/provider";
import { localSuccessStoryVideos } from "@/content/success-stories";
import { CtaBand, Notice, PageHero, Section } from "@/components/site/ui";
import { TestimonialSection } from "@/components/site/testimonial-section";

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
              {t("stories.videoTitle")}
            </h2>
            <p className="relative mx-auto mt-3 max-w-md text-sm leading-relaxed text-charcoal/70">
              {t("stories.videoBody")}
            </p>
          </div>
        </div>

        <div className="mt-8">
          <Notice title={t("common.verifiedNote")}>{t("home.stories.note")}</Notice>
        </div>

        <div className="mt-12">
          <div className="mb-6 flex items-end justify-between gap-4">
            <h2 className="font-display text-2xl font-semibold text-navy-950 sm:text-3xl">{t("stories.videoListTitle")}</h2>
            <span className="text-xs font-semibold text-charcoal/50">{localSuccessStoryVideos.length} videos</span>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {localSuccessStoryVideos.map((file, index) => (
              <article key={file} className="overflow-hidden rounded-[1.5rem] border border-navy-900/10 bg-card shadow-warm">
                <video
                  src={`/stories/${file}`}
                  title={`${t("stories.videoTitle")} ${index + 1}`}
                  controls
                  preload="metadata"
                  playsInline
                  className="aspect-[9/16] w-full bg-navy-50 object-cover"
                />
                <div className="flex items-center justify-between gap-3 p-4">
                  <span className="text-xs font-semibold text-charcoal/65">{t("stories.studentVideo")} {index + 1}</span>
                </div>
              </article>
            ))}
          </div>
        </div>

        <TestimonialSection />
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
