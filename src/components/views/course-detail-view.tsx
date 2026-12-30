"use client";

import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  ChevronDown,
  Clock,
  MapPin,
  Wallet,
} from "lucide-react";
import type { Course } from "@/content/courses";
import { courses } from "@/content/courses";
import { coursePhotos } from "@/content/media";
import { useI18n } from "@/lib/i18n/provider";
import {
  CtaBand,
  CheckItem,
  GoldRule,
  Notice,
  Section,
  SectionHeading,
} from "@/components/site/ui";
import { CourseCard } from "@/components/site/course-card";
import { FaqList } from "@/components/site/faq-list";
import { FeesTable } from "@/components/site/fees-table";
import { LocaleLink } from "@/components/site/locale-link";
import { Photo } from "@/components/site/photo";
import type { TranslationKey } from "@/lib/i18n/dictionary";

const categoryKey: Record<Course["category"], TranslationKey> = {
  hospitality: "courses.filter.hospitality",
  culinary: "courses.filter.culinary",
  maritime: "courses.filter.maritime",
  operations: "courses.filter.operations",
};

const faqKeys = ["duration", "fee", "schedule", "start", "requirements"] as const;

export function CourseDetailView({ course }: { course: Course }) {
  const { t, pick, locale } = useI18n();
  const related = courses.filter((item) => item.slug !== course.slug).slice(0, 3);
  const photo = coursePhotos[course.slug];

  const meta = [
    [t("common.duration"), pick(course.duration), CalendarDays],
    [t("common.schedule"), pick(course.schedule), Clock],
    [t("common.time"), pick(course.time), Clock],
    [t("common.startDate"), pick(course.startDate), CalendarDays],
    [t("common.batch"), pick(course.batch), CalendarDays],
    [t("common.fee"), pick(course.fee), Wallet],
  ] as const;

  const values: Record<string, string> = {
    course: pick(course.title),
    duration: pick(course.duration),
    schedule: pick(course.schedule),
    time: pick(course.time),
    fee: pick(course.fee),
    requirements: course.requirements.map((item) => pick(item)).join(" "),
  };

  const fill = (template: string) =>
    template.replace(/\{(\w+)\}/g, (match, key: string) => values[key] ?? match);

  const faqs = faqKeys.map((key) => ({
    question: fill(t(`course.faq.${key}Q` as TranslationKey)),
    answer: fill(t(`course.faq.${key}A` as TranslationKey)),
  }));

  return (
    <>
      <div className="border-b border-navy-900/10 bg-ivory">
        <div className="container-site flex items-center gap-2 py-4 text-xs text-charcoal/60">
          <LocaleLink
            href="/courses"
            className="inline-flex items-center gap-1.5 font-semibold text-gold-700 hover:text-gold-800"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            {t("common.backToCourses")}
          </LocaleLink>
          <span aria-hidden="true">/</span>
          <span className="truncate font-semibold text-navy-950">
            {pick(course.title)}
          </span>
        </div>
      </div>

      <section className="bg-paper relative overflow-hidden border-b border-navy-900/10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full border border-gold-500/20 bg-gold-100/40"
        />
        <div className="container-site relative grid gap-12 py-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:py-16">
          <div>
            {course.upcoming && (
              <p className="mb-3 text-sm font-semibold text-navy-700">
                {locale === "my" ? "မကြာမီဖွင့်မည်" : "Upcoming"}
              </p>
            )}
            <span className="inline-flex rounded-full bg-gold-100 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-gold-800">
              {t(categoryKey[course.category])}
            </span>
            <h1 className="mt-5 max-w-2xl heading-balance font-display text-[2rem] font-semibold leading-[1.08] tracking-tight text-navy-950 sm:text-[2.5rem] lg:text-[3rem]">
              {pick(course.title)}
            </h1>
            <p className="mt-3 text-xs font-bold uppercase tracking-[0.14em] text-gold-700">
              {pick(course.subtitle)}
            </p>
            <p className="mt-5 max-w-xl leading-relaxed text-charcoal/75">
              {pick(course.summary)}
            </p>

            <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-5 rounded-[1.75rem] bg-navy-950 p-6 text-ivory sm:grid-cols-3 sm:p-7">
              {meta.map(([label, value, Icon]) => (
                <div key={label}>
                  <dt className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.12em] text-ivory/45">
                    <Icon className="h-3 w-3 text-gold-300" aria-hidden="true" />
                    {label}
                  </dt>
                  <dd className="mt-1.5 text-sm font-semibold text-ivory">
                    {value}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <LocaleLink
                href={`/admission?course=${course.slug}`}
                className="btn btn-gold"
              >
                {t("common.applyNow")}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </LocaleLink>
              <LocaleLink href="/contact" className="btn btn-outline">
                {t("common.contactUs")}
              </LocaleLink>
            </div>
            <p className="mt-4 text-xs leading-relaxed text-charcoal/60">
              {t("common.feeNote")}
            </p>
          </div>

          <div className="relative mx-auto w-full max-w-sm lg:max-w-md">
            <div
              aria-hidden="true"
              className="arch-frame absolute -right-3 -top-3 hidden h-full w-full border border-gold-400/50 sm:block"
            />
            <div className="arch-frame relative aspect-[4/5] overflow-hidden bg-navy-950 shadow-warm">
              <Photo
                src={photo?.src ?? null}
                alt={pick(course.title)}
                label={t("common.photoPlaceholder")}
                priority
                sizes="(min-width: 1024px) 42vw, 100vw"
              />
            </div>
          </div>
        </div>
      </section>

      <Section>
        <div className="grid gap-12 lg:grid-cols-[0.95fr_1.05fr]">
          <div>
            <h2 className="font-display text-2xl font-semibold text-navy-950">
              {t("course.detail.overview")}
            </h2>
            <GoldRule className="mt-4" />
            <p className="mt-5 leading-relaxed text-charcoal/75">
              {pick(course.description)}
            </p>

            <h2 className="mt-10 font-display text-2xl font-semibold text-navy-950">
              {t("course.detail.objectives")}
            </h2>
            <GoldRule className="mt-4" />
            <ul className="mt-5 space-y-3.5">
              {course.objectives.length === 0 && <li className="text-sm text-charcoal/70">{t("common.notConfirmed")}</li>}
              {course.objectives.map((item, index) => (
                <CheckItem key={index}>{pick(item)}</CheckItem>
              ))}
            </ul>

            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-navy-900/10 bg-card p-5">
                <h3 className="text-[11px] font-bold uppercase tracking-[0.12em] text-gold-700">
                  {t("course.detail.requirements")}
                </h3>
                <ul className="mt-3 space-y-2 text-sm leading-relaxed text-charcoal/70">
                  {course.requirements.length === 0 && <li>{t("common.notConfirmed")}</li>}
                  {course.requirements.map((item, index) => (
                    <li key={index} className="flex gap-2">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1 w-1 shrink-0 rounded-full bg-gold-600"
                      />
                      {pick(item)}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-2xl border border-navy-900/10 bg-card p-5">
                <h3 className="text-[11px] font-bold uppercase tracking-[0.12em] text-gold-700">
                  {t("course.detail.trainingMethod")}
                </h3>
                <ul className="mt-3 space-y-2 text-sm leading-relaxed text-charcoal/70">
                  {course.trainingMethod.length === 0 && <li>{t("common.notConfirmed")}</li>}
                  {course.trainingMethod.map((item, index) => (
                    <li key={index} className="flex gap-2">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1 w-1 shrink-0 rounded-full bg-gold-600"
                      />
                      {pick(item)}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div>
            <h2 className="font-display text-2xl font-semibold text-navy-950">
              {t("course.detail.curriculum")}
            </h2>
            <GoldRule className="mt-4" />
            <div className="mt-6 space-y-3">
              {course.curriculum.length === 0 && <p className="text-sm text-charcoal/70">{t("common.notConfirmed")}</p>}
              {course.curriculum.map((module, index) => (
                <details
                  key={index}
                  className="group rounded-2xl border border-navy-900/10 bg-card px-5 py-4 open:border-gold-300 open:bg-gold-50/60"
                  open={index === 0}
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-bold text-navy-950 [&::-webkit-details-marker]:hidden">
                    {pick(module.title)}
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gold-100 text-gold-700 transition-transform group-open:rotate-180 group-open:bg-gold-600 group-open:text-white">
                      <ChevronDown className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </summary>
                  <ul className="mt-3 space-y-2 pl-1 text-sm leading-relaxed text-charcoal/70">
                    {module.topics.map((topic, topicIndex) => (
                      <li key={topicIndex} className="flex gap-2">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1 w-1 shrink-0 rounded-full bg-gold-500"
                        />
                        {pick(topic)}
                      </li>
                    ))}
                  </ul>
                </details>
              ))}
            </div>

            <div className="mt-6">
              <Notice title={t("common.campus")}>
                <span className="inline-flex items-start gap-2">
                  <MapPin
                    className="mt-0.5 h-4 w-4 shrink-0 text-gold-700"
                    aria-hidden="true"
                  />
                  {t("about.location.body")}
                </span>
              </Notice>
            </div>

            <div className="relative mt-6 overflow-hidden rounded-[1.75rem] bg-navy-950 p-7 text-ivory">
              <span
                aria-hidden="true"
                className="absolute -right-10 -top-10 h-36 w-36 rounded-full bg-gold-500/20 blur-2xl"
              />
              <h3 className="relative font-display text-2xl font-semibold">
                {t("course.detail.enquiryTitle")}
              </h3>
              <p className="relative mt-2 text-sm leading-relaxed text-ivory/70">
                {t("course.detail.enquiryBody")}
              </p>
              <LocaleLink
                href={`/admission?course=${course.slug}`}
                className="btn btn-gold relative mt-6 w-full"
              >
                {t("common.admissionInquiry")}
              </LocaleLink>
            </div>
          </div>
        </div>
      </Section>

      {/* Fees */}
      <Section className="border-y border-navy-900/10 bg-paper">
        <SectionHeading
          eyebrow={t("fees.eyebrow")}
          title={t("fees.title")}
          subtitle={t("fees.subtitle")}
        />
        <div className="mt-10">
          <FeesTable />
        </div>
        <p className="mt-4 text-xs leading-relaxed text-charcoal/60">{t("fees.note")}</p>
      </Section>

      {/* FAQ */}
      <Section className="border-b border-navy-900/10 bg-ivory-dark/60">
        <div className="grid gap-10 lg:grid-cols-[0.78fr_1.22fr] lg:items-start">
          <div className="lg:sticky lg:top-32">
            <SectionHeading
              eyebrow={t("home.faq.eyebrow")}
              title={t("home.faq.title")}
              subtitle={t("course.detail.faqSubtitle")}
            />
          </div>
          <FaqList items={faqs} />
        </div>
      </Section>

      <Section>
        <h2 className="font-display text-2xl font-semibold text-navy-950 sm:text-3xl">
          {t("course.detail.related")}
        </h2>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {related.map((item) => (
            <CourseCard key={item.slug} course={item} />
          ))}
        </div>
      </Section>

      <CtaBand
        eyebrow={t("home.cta.eyebrow")}
        title={t("home.cta.title")}
        body={t("home.cta.subtitle")}
        primaryLabel={t("common.applyNow")}
        primaryHref={`/admission?course=${course.slug}`}
        secondaryLabel={t("common.contactUs")}
        secondaryHref="/contact"
      />
    </>
  );
}
