"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CalendarDays, Clock, Wallet } from "lucide-react";
import type { Course } from "@/content/courses";
import { useI18n } from "@/lib/i18n/provider";
import type { TranslationKey } from "@/lib/i18n/dictionary";

const categoryKey: Record<Course["category"], TranslationKey> = {
    hospitality: "courses.filter.hospitality",
    culinary: "courses.filter.culinary",
    maritime: "courses.filter.maritime",
    operations: "courses.filter.operations",
};

export function CourseCard({ course }: { course: Course }) {
    const { t, pick } = useI18n();

    return (
        <article className="card-lux card-lux-hover group flex flex-col overflow-hidden rounded-sm">
            <Link
                href={`/courses/${course.slug}`}
                className="relative block aspect-[16/10] overflow-hidden bg-navy-100"
                tabIndex={-1}
                aria-hidden="true"
            >
                <Image
                    src={course.image}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute left-3 top-3 rounded-sm bg-navy-950/90 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-gold-300">
                    {t(categoryKey[course.category])}
                </span>
            </Link>

            <div className="flex flex-1 flex-col p-5 sm:p-6">
                <h3 className="font-display text-xl leading-snug text-navy-900">
                    <Link
                        href={`/courses/${course.slug}`}
                        className="transition-colors hover:text-gold-700"
                    >
                        {pick(course.title)}
                    </Link>
                </h3>
                <p className="mt-1 text-xs font-semibold uppercase tracking-[0.1em] text-gold-700">
                    {pick(course.subtitle)}
                </p>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-charcoal/70">
                    {pick(course.summary)}
                </p>

                <dl className="mt-5 grid grid-cols-1 gap-2 border-t border-black/5 pt-4 text-xs text-charcoal/65">
                    <div className="flex items-center gap-2">
                        <CalendarDays className="h-3.5 w-3.5 text-gold-600" aria-hidden="true" />
                        <dt className="sr-only">{t("common.duration")}</dt>
                        <dd>{pick(course.duration)}</dd>
                    </div>
                    <div className="flex items-center gap-2">
                        <Clock className="h-3.5 w-3.5 text-gold-600" aria-hidden="true" />
                        <dt className="sr-only">{t("common.schedule")}</dt>
                        <dd>
                            {pick(course.schedule)} · {pick(course.time)}
                        </dd>
                    </div>
                    <div className="flex items-center gap-2">
                        <Wallet className="h-3.5 w-3.5 text-gold-600" aria-hidden="true" />
                        <dt className="sr-only">{t("common.fee")}</dt>
                        <dd>
                            <span className="rounded-sm bg-gold-50 px-1.5 py-0.5 text-gold-800">
                                {pick(course.fee)}
                            </span>
                        </dd>
                    </div>
                </dl>

                <div className="mt-5 flex items-center justify-between gap-3">
                    <Link
                        href={`/courses/${course.slug}`}
                        className="inline-flex items-center gap-1.5 text-sm font-bold text-navy-900 transition-colors hover:text-gold-700"
                    >
                        {t("common.viewDetails")}
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                    <Link
                        href={`/admission?course=${course.slug}`}
                        className="text-xs font-semibold uppercase tracking-[0.1em] text-gold-700 underline underline-offset-4"
                    >
                        {t("common.applyNow")}
                    </Link>
                </div>
            </div>
        </article>
    );
}
