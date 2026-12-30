"use client";

import { ArrowRight, CalendarDays, Clock, Wallet } from "lucide-react";
import type { Course } from "@/content/courses";
import { coursePhotos } from "@/content/media";
import { useI18n } from "@/lib/i18n/provider";
import type { TranslationKey } from "@/lib/i18n/dictionary";
import { LocaleLink } from "./locale-link";
import { Photo } from "./photo";

const categoryKey: Record<Course["category"], TranslationKey> = {
  hospitality: "courses.filter.hospitality",
  culinary: "courses.filter.culinary",
  maritime: "courses.filter.maritime",
  operations: "courses.filter.operations",
};

export function CourseCard({
  course,
  featured = false,
}: {
  course: Course;
  featured?: boolean;
}) {
  const { t, pick, locale } = useI18n();
  const photo = coursePhotos[course.slug];

  return (
    <article
      className={`card-lux card-lux-hover group flex overflow-hidden ${
        featured ? "flex-col md:flex-row" : "flex-col"
      }`}
    >
      <LocaleLink
        href={`/courses/${course.slug}`}
        className={`relative block overflow-hidden bg-navy-950 ${
          featured
            ? "aspect-[4/3] md:aspect-auto md:min-h-[21rem] md:w-[46%]"
            : "aspect-[16/10]"
        }`}
        tabIndex={-1}
        aria-hidden="true"
      >
        <Photo
          src={photo?.src ?? null}
          alt=""
          label={t("common.photoPlaceholder")}
          sizes={
            featured
              ? "(min-width: 1024px) 30vw, (min-width: 768px) 46vw, 100vw"
              : "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          }
          imageClassName="transition-transform duration-700 group-hover:scale-105"
        />
        <span className="absolute left-4 top-4 z-10 rounded-full bg-ivory/95 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-navy-950 backdrop-blur">
          {t(categoryKey[course.category])}
        </span>
      </LocaleLink>

      <div
        className={`flex flex-1 flex-col p-6 sm:p-7 ${
          featured ? "md:justify-center" : ""
        }`}
      >
        {course.upcoming && (
          <span className="mb-3 self-start rounded-full bg-navy-50 px-3 py-1 text-xs font-semibold text-navy-800">
            {locale === "my" ? "မကြာမီဖွင့်မည်" : "Upcoming"}
          </span>
        )}
        <h3
          className={`font-display font-semibold leading-snug text-navy-950 ${
            featured ? "text-2xl lg:text-[1.9rem]" : "text-xl"
          }`}
        >
          <LocaleLink
            href={`/courses/${course.slug}`}
            className="transition-colors hover:text-gold-700"
          >
            {pick(course.title)}
          </LocaleLink>
        </h3>
        <p className="mt-2 text-[11px] font-bold uppercase tracking-[0.14em] text-gold-700">
          {pick(course.subtitle)}
        </p>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-charcoal/70">
          {pick(course.summary)}
        </p>

        <dl className="mt-6 grid gap-3 border-t border-navy-900/10 pt-5 text-xs text-charcoal/70 sm:grid-cols-2">
          <div className="flex items-start gap-2">
            <CalendarDays
              className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold-600"
              aria-hidden="true"
            />
            <div>
              <dt className="text-[10px] font-bold uppercase tracking-[0.1em] text-charcoal/45">
                {t("common.duration")}
              </dt>
              <dd className="mt-0.5">{pick(course.duration)}</dd>
            </div>
          </div>
          <div className="flex items-start gap-2">
            <Clock
              className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold-600"
              aria-hidden="true"
            />
            <div>
              <dt className="text-[10px] font-bold uppercase tracking-[0.1em] text-charcoal/45">
                {t("common.schedule")}
              </dt>
              <dd className="mt-0.5">
                {pick(course.schedule)} · {pick(course.time)}
              </dd>
            </div>
          </div>
          <div className="flex items-start gap-2 sm:col-span-2">
            <Wallet
              className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold-600"
              aria-hidden="true"
            />
            <div>
              <dt className="text-[10px] font-bold uppercase tracking-[0.1em] text-charcoal/45">
                {t("common.fee")}
              </dt>
              <dd className="mt-0.5 font-display text-base font-semibold text-gold-700">
                {pick(course.fee)}
              </dd>
            </div>
          </div>
        </dl>

        <div className="mt-6 flex items-center justify-between gap-3">
          <LocaleLink
            href={`/courses/${course.slug}`}
            className="inline-flex items-center gap-1.5 text-sm font-bold text-navy-950 transition-colors hover:text-gold-700"
          >
            {t("common.viewDetails")}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </LocaleLink>
          <LocaleLink
            href={`/admission?course=${course.slug}`}
            className="rounded-full bg-navy-950 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.08em] text-ivory transition-colors hover:bg-gold-600"
          >
            {t("common.applyNow")}
          </LocaleLink>
        </div>
      </div>
    </article>
  );
}
