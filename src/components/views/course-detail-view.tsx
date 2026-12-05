"use client";

import Image from "next/image";
import Link from "next/link";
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
import { useI18n } from "@/lib/i18n/provider";
import { CtaBand, CheckItem, GoldRule, Notice, Section } from "@/components/site/ui";
import { CourseCard } from "@/components/site/course-card";
import type { TranslationKey } from "@/lib/i18n/dictionary";

const categoryKey: Record<Course["category"], TranslationKey> = {
  hospitality: "courses.filter.hospitality",
  culinary: "courses.filter.culinary",
  maritime: "courses.filter.maritime",
  operations: "courses.filter.operations",
};

export function CourseDetailView({ course }: { course: Course }) {
  const { t, pick } = useI18n();
  const related = courses.filter((item) => item.slug !== course.slug).slice(0, 3);

  const meta = [
    [t("common.duration"), pick(course.duration), CalendarDays],
    [t("common.schedule"), pick(course.schedule), Clock],
    [t("common.time"), pick(course.time), Clock],
    [t("common.startDate"), pick(course.startDate), CalendarDays],
    [t("common.batch"), pick(course.batch), CalendarDays],
    [t("common.fee"), pick(course.fee), Wallet],
  ] as const;

  return (
    <>
      <div className="border-b border-navy-900/10 bg-white">
        <div className="container-site flex items-center gap-2 py-3 text-xs text-charcoal/55">
          <Link href="/courses" className="inline-flex items-center gap-1 hover:text-navy-900">
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            {t("common.backToCourses")}
          </Link>
          <span aria-hidden="true">/</span>
          <span className="truncate font-semibold text-navy-900">{pick(course.title)}</span>
        </div>
      </div>

      <section className="bg-paper">
        <div className="container-site grid gap-10 py-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-start lg:py-16">
          <div>
            <span className="inline-flex rounded-sm bg-gold-100 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-gold-800">
              {t(categoryKey[course.category])}
            </span>
            <h1 className="mt-4 font-display text-4xl leading-tight text-navy-900 sm:text-5xl">
              {pick(course.title)}
            </h1>
            <p className="mt-2 text-sm font-semibold uppercase tracking-[0.12em] text-gold-700">
              {pick(course.subtitle)}
            </p>
            <p className="mt-5 max-w-xl leading-relaxed text-charcoal/75">
              {pick(course.summary)}
            </p>

            <dl className="mt-7 grid grid-cols-2 gap-x-6 gap-y-4 rounded-sm border border-navy-900/10 bg-white p-5 sm:grid-cols-3">
              {meta.map(([label, value, Icon]) => (
                <div key={label}>
                  <dt className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.12em] text-charcoal/45">
                    <Icon className="h-3 w-3 text-gold-600" aria-hidden="true" />
                    {label}
                  </dt>
                  <dd className="mt-1 text-sm font-semibold text-navy-900">{value}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Link
                href={`/admission?course=${course.slug}`}
                className="btn btn-gold"
              >
                {t("common.applyNow")}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link href="/contact" className="btn btn-outline">
                {t("common.contactUs")}
              </Link>
            </div>
            <p className="mt-3 text-xs leading-relaxed text-charcoal/50">
              {t("common.feeNote")}
            </p>
          </div>

          <div className="relative aspect-[4/3] overflow-hidden rounded-sm bg-navy-100 lg:aspect-[4/4.4]">
            <Image
              src={course.image}
              alt={pick(course.title)}
              fill
              priority
              sizes="(min-width: 1024px) 42vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      <Section>
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <h2 className="font-display text-2xl text-navy-900">
              {t("course.detail.overview")}
            </h2>
            <GoldRule className="mt-4" />
            <p className="mt-5 leading-relaxed text-charcoal/75">
              {pick(course.description)}
            </p>

            <h2 className="mt-10 font-display text-2xl text-navy-900">
              {t("course.detail.objectives")}
            </h2>
            <GoldRule className="mt-4" />
            <ul className="mt-5 space-y-3">
              {course.objectives.map((item, index) => (
                <CheckItem key={index}>{pick(item)}</CheckItem>
              ))}
            </ul>

            <div className="mt-10 grid gap-6 sm:grid-cols-2">
              <div>
                <h3 className="text-sm font-bold uppercase tracking-[0.12em] text-navy-900">
                  {t("course.detail.requirements")}
                </h3>
                <ul className="mt-3 space-y-2 text-sm leading-relaxed text-charcoal/70">
                  {course.requirements.map((item, index) => (
                    <li key={index} className="flex gap-2">
                      <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 rounded-full bg-gold-600" />
                      {pick(item)}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="text-sm font-bold uppercase tracking-[0.12em] text-navy-900">
                  {t("course.detail.trainingMethod")}
                </h3>
                <ul className="mt-3 space-y-2 text-sm leading-relaxed text-charcoal/70">
                  {course.trainingMethod.map((item, index) => (
                    <li key={index} className="flex gap-2">
                      <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 rounded-full bg-gold-600" />
                      {pick(item)}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div>
            <h2 className="font-display text-2xl text-navy-900">
              {t("course.detail.curriculum")}
            </h2>
            <GoldRule className="mt-4" />
            <div className="mt-5 divide-y divide-navy-900/10 border-y border-navy-900/10">
              {course.curriculum.map((module, index) => (
                <details key={index} className="group py-4" open={index === 0}>
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-bold text-navy-900 [&::-webkit-details-marker]:hidden">
                    {pick(module.title)}
                    <ChevronDown
                      className="h-4 w-4 shrink-0 text-gold-600 transition-transform group-open:rotate-180"
                      aria-hidden="true"
                    />
                  </summary>
                  <ul className="mt-3 space-y-2 pl-1 text-sm leading-relaxed text-charcoal/70">
                    {module.topics.map((topic, topicIndex) => (
                      <li key={topicIndex} className="flex gap-2">
                        <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 rounded-full bg-gold-500" />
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
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-700" aria-hidden="true" />
                  {t("about.location.body")}
                </span>
              </Notice>
            </div>

            <div className="mt-6 rounded-sm bg-navy-950 p-6 text-white">
              <h3 className="font-display text-xl">{t("course.detail.enquiryTitle")}</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/65">
                {t("course.detail.enquiryBody")}
              </p>
              <Link
                href={`/admission?course=${course.slug}`}
                className="btn btn-gold mt-5 w-full"
              >
                {t("common.admissionInquiry")}
              </Link>
            </div>
          </div>
        </div>
      </Section>

      <Section className="border-t border-navy-900/5 bg-ivory-dark/60">
        <h2 className="font-display text-2xl text-navy-900">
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
