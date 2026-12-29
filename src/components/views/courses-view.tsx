"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { useI18n } from "@/lib/i18n/provider";
import {
  courseCategories,
  courses,
  type CourseCategory,
} from "@/content/courses";
import { CourseCard } from "@/components/site/course-card";
import { FeesTable } from "@/components/site/fees-table";
import { CtaBand, PageHero, Section, SectionHeading } from "@/components/site/ui";

export function CoursesView() {
  const { t } = useI18n();
  const [category, setCategory] = useState<CourseCategory | "all">("all");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase();
    return courses.filter((course) => {
      const matchesCategory = category === "all" || course.category === category;
      const matchesQuery =
        !term ||
        course.title.en.toLowerCase().includes(term) ||
        course.title.my.toLowerCase().includes(term) ||
        course.summary.en.toLowerCase().includes(term);
      return matchesCategory && matchesQuery;
    });
  }, [category, query]);

  return (
    <>
      <PageHero
        eyebrow={t("courses.hero.eyebrow")}
        title={t("courses.hero.title")}
        subtitle={t("courses.hero.subtitle")}
        breadcrumbs={[
          { name: t("nav.home"), href: "/" },
          { name: t("nav.courses") },
        ]}
      />

      <Section>
        <div className="flex flex-col gap-5 rounded-[1.75rem] border border-navy-900/10 bg-card p-4 sm:p-5 lg:flex-row lg:items-center lg:justify-between">
          <div
            className="flex flex-wrap gap-2"
            role="group"
            aria-label={t("common.category")}
          >
            {courseCategories.map((item) => (
              <button
                key={item.value}
                type="button"
                onClick={() => setCategory(item.value)}
                aria-pressed={category === item.value}
                className={`rounded-full px-4 py-2 text-xs font-bold uppercase tracking-[0.08em] transition-colors ${
                  category === item.value
                    ? "bg-navy-950 text-ivory shadow-sm"
                    : "bg-ivory/70 text-charcoal/65 hover:bg-gold-100 hover:text-navy-950"
                }`}
              >
                {t(item.key)}
              </button>
            ))}
          </div>

          <label className="relative block w-full lg:w-80">
            <span className="sr-only">{t("courses.hero.title")}</span>
            <Search
              className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-gold-600"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={t("courses.hero.eyebrow")}
              className="input-lux !rounded-full !pl-11"
            />
          </label>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((course) => (
            <CourseCard key={course.slug} course={course} />
          ))}
        </div>

        {filtered.length === 0 ? (
          <div className="mt-8 rounded-[1.75rem] border border-dashed border-navy-900/20 p-10 text-center text-sm text-charcoal/60">
            {t("courses.empty")}
          </div>
        ) : null}

        <p className="mt-8 text-xs leading-relaxed text-charcoal/60">
          {t("courses.feeNote")}
        </p>
      </Section>

      <Section className="border-y border-navy-900/10 bg-ivory-dark/60">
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
