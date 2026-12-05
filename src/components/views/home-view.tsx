"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  BookOpen,
  BriefcaseBusiness,
  GraduationCap,
  HandHeart,
  Languages,
  MapPin,
  Ship,
  Sparkles,
  Users,
} from "lucide-react";
import { useI18n } from "@/lib/i18n/provider";
import { courses, getFeaturedCourses } from "@/content/courses";
import { instructors } from "@/content/instructors";
import { illustrativeImages, site } from "@/content/site";
import { CourseCard } from "@/components/site/course-card";
import {
  CheckItem,
  CtaBand,
  GoldRule,
  Notice,
  Section,
  SectionHeading,
  Stat,
} from "@/components/site/ui";

export function HomeView() {
  const { t, pick } = useI18n();
  const featured = getFeaturedCourses(3);

  const stats: { value: string; label: string; hint?: string }[] = [
    {
      value:
        site.studentsTrained === null
          ? "—"
          : `${new Intl.NumberFormat("en-US").format(site.studentsTrained)}${
              site.studentsTrainedIsMinimum ? "+" : ""
            }`,
      label: t("home.stats.students"),
      hint:
        site.studentsTrained === null ? t("home.stats.pending") : undefined,
    },
    { value: String(courses.length), label: t("footer.programs") },
    { value: String(instructors.length), label: t("home.stats.faculty") },
    { value: String(site.trainingAreas), label: t("home.stats.areas") },
    { value: String(site.campuses), label: t("common.campus") },
  ];

  const focus = [
    {
      icon: BookOpen,
      title: t("home.why.item1Title"),
      body: t("home.why.item1Desc"),
    },
    {
      icon: HandHeart,
      title: t("home.why.item2Title"),
      body: t("home.why.item2Desc"),
    },
    {
      icon: Languages,
      title: t("home.why.item3Title"),
      body: t("home.why.item3Desc"),
    },
    {
      icon: Award,
      title: t("home.why.item4Title"),
      body: t("home.why.item4Desc"),
    },
    {
      icon: Ship,
      title: t("home.why.item5Title"),
      body: t("home.why.item5Desc"),
    },
    {
      icon: MapPin,
      title: t("home.why.item6Title"),
      body: t("home.why.item6Desc"),
    },
  ];

  const approach = [
    ["01", t("home.approach.step1Title"), t("home.approach.step1Desc")],
    ["02", t("home.approach.step2Title"), t("home.approach.step2Desc")],
    ["03", t("home.approach.step3Title"), t("home.approach.step3Desc")],
    ["04", t("home.approach.step4Title"), t("home.approach.step4Desc")],
  ];

  const facultyAreas = [
    { icon: GraduationCap, title: t("instructors.area1.title") },
    { icon: BriefcaseBusiness, title: t("instructors.area2.title") },
    { icon: Users, title: t("instructors.area3.title") },
    { icon: Ship, title: t("instructors.area4.title") },
  ];

  const news = [
    [t("news.item1.date"), t("news.item1.title"), t("news.item1.excerpt")],
    [t("news.item2.date"), t("news.item2.title"), t("news.item2.excerpt")],
    [t("news.item3.date"), t("news.item3.title"), t("news.item3.excerpt")],
  ];

  return (
    <>
      {/* ── Hero ─────────────────────────────────────────────────────────── */}
      <section className="bg-paper relative overflow-hidden">
        <div className="container-site grid items-center gap-12 py-14 lg:grid-cols-[1.05fr_0.95fr] lg:py-20">
          <div>
            <p className="eyebrow">{t("home.hero.eyebrow")}</p>
            <h1 className="mt-5 font-display text-4xl leading-[1.12] tracking-tight text-navy-900 sm:text-5xl lg:text-[3.4rem]">
              {t("home.hero.title")}
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-charcoal/70">
              {t("home.hero.subtitle")}
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/courses" className="btn btn-navy">
                {t("home.hero.ctaPrimary")}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link href="/admission" className="btn btn-outline">
                {t("home.hero.ctaSecondary")}
              </Link>
            </div>

            <dl className="mt-10 grid max-w-lg grid-cols-3 gap-5 border-t border-navy-900/10 pt-6">
              <div>
                <dt className="text-[10px] font-bold uppercase tracking-[0.14em] text-charcoal/45">
                  {t("home.hero.fact1Label")}
                </dt>
                <dd className="mt-1 text-sm font-semibold text-navy-900">
                  {t("home.hero.fact1Value")}
                </dd>
              </div>
              <div>
                <dt className="text-[10px] font-bold uppercase tracking-[0.14em] text-charcoal/45">
                  {t("home.hero.fact2Label")}
                </dt>
                <dd className="mt-1 text-sm font-semibold text-navy-900">
                  {t("home.hero.fact2Value")}
                </dd>
              </div>
              <div>
                <dt className="text-[10px] font-bold uppercase tracking-[0.14em] text-charcoal/45">
                  {t("home.hero.fact3Label")}
                </dt>
                <dd className="mt-1 text-sm font-semibold text-navy-900">
                  {t("home.hero.fact3Value")}
                </dd>
              </div>
            </dl>
          </div>

          <div className="relative">
            <div className="absolute -left-4 -top-4 hidden h-full w-full rounded-sm border border-gold-400/50 sm:block" />
            <div className="relative aspect-[4/5] overflow-hidden rounded-sm bg-navy-100 shadow-[0_30px_70px_-40px_rgba(10,37,64,0.6)]">
              <Image
                src={illustrativeImages.hero}
                alt={t("home.hero.imageAlt")}
                fill
                priority
                sizes="(min-width: 1024px) 45vw, 100vw"
                className="object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy-950/85 via-navy-950/20 to-transparent p-5 pt-16">
                <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-gold-300">
                  {site.shortName}
                </p>
                <p className="mt-1 text-sm font-semibold text-white">
                  {pick(site.address)}
                </p>
              </div>
            </div>
            <p className="mt-3 text-right text-[10px] uppercase tracking-[0.12em] text-charcoal/40">
              {t("home.disclaimer")}
            </p>
          </div>
        </div>
      </section>

      {/* ── At a glance ──────────────────────────────────────────────────── */}
      <div className="border-y border-navy-900/10 bg-white">
        <div className="container-site grid grid-cols-2 gap-x-6 gap-y-8 py-7 sm:grid-cols-3 lg:grid-cols-5">
          {stats.map((stat, index) => (
            <div
              key={stat.label}
              className={index === 0 ? "col-span-2 sm:col-span-1" : undefined}
            >
              <Stat
                value={stat.value}
                label={stat.label}
                hint={stat.hint}
              />
            </div>
          ))}
        </div>
      </div>

      {/* ── About ────────────────────────────────────────────────────────── */}
      <Section>
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div className="relative order-2 lg:order-1">
            <div className="relative aspect-[5/4] overflow-hidden rounded-sm bg-navy-100">
              <Image
                src={illustrativeImages.intro}
                alt={t("home.intro.title")}
                fill
                sizes="(min-width: 1024px) 45vw, 100vw"
                className="object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -right-3 hidden max-w-[15rem] rounded-sm bg-navy-950 p-5 text-white shadow-lg sm:block">
              <Sparkles className="h-5 w-5 text-gold-400" aria-hidden="true" />
              <p className="mt-2 font-display text-lg leading-snug">
                {t("home.intro.point1")}
              </p>
            </div>
          </div>

          <div className="order-1 lg:order-2">
            <SectionHeading
              eyebrow={t("home.intro.eyebrow")}
              title={t("home.intro.title")}
            />
            <GoldRule className="mt-6" />
            <p className="mt-6 leading-relaxed text-charcoal/75">
              {t("home.intro.body1")}
            </p>
            <p className="mt-4 leading-relaxed text-charcoal/75">
              {t("home.intro.body2")}
            </p>

            <ul className="mt-7 grid gap-3 sm:grid-cols-2">
              <CheckItem>{t("home.intro.point1")}</CheckItem>
              <CheckItem>{t("home.intro.point2")}</CheckItem>
              <CheckItem>{t("home.intro.point3")}</CheckItem>
              <CheckItem>{t("home.intro.point4")}</CheckItem>
            </ul>

            <Link
              href="/about"
              className="mt-8 inline-flex items-center gap-2 text-sm font-bold text-navy-900 transition-colors hover:text-gold-700"
            >
              {t("home.intro.cta")}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </Section>

      {/* ── Programs ─────────────────────────────────────────────────────── */}
      <Section className="bg-ivory-dark/60 border-y border-navy-900/5">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading
            eyebrow={t("home.courses.eyebrow")}
            title={t("home.courses.title")}
            subtitle={t("home.courses.subtitle")}
          />
          <Link
            href="/courses"
            className="inline-flex shrink-0 items-center gap-2 text-sm font-bold text-navy-900 transition-colors hover:text-gold-700"
          >
            {t("home.courses.cta")}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featured.map((course) => (
            <CourseCard key={course.slug} course={course} />
          ))}
        </div>

        <p className="mt-6 text-xs leading-relaxed text-charcoal/50">
          {t("courses.feeNote")}
        </p>
      </Section>

      {/* ── Why ORYX ─────────────────────────────────────────────────────── */}
      <Section>
        <SectionHeading
          eyebrow={t("home.why.eyebrow")}
          title={t("home.why.title")}
          subtitle={t("home.why.subtitle")}
          align="center"
        />
        <div className="mt-12 grid gap-x-8 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
          {focus.map((item) => (
            <div key={item.title} className="border-t border-navy-900/10 pt-5">
              <item.icon className="h-6 w-6 text-gold-600" aria-hidden="true" />
              <h3 className="mt-3 font-display text-lg text-navy-900">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-charcoal/70">
                {item.body}
              </p>
            </div>
          ))}
        </div>
      </Section>

      {/* ── Approach ─────────────────────────────────────────────────────── */}
      <section className="bg-navy-950 py-16 text-white sm:py-20 lg:py-24">
        <div className="container-site">
          <SectionHeading
            eyebrow={t("home.approach.eyebrow")}
            title={t("home.approach.title")}
            subtitle={t("home.approach.subtitle")}
            light
          />
          <div className="mt-12 grid gap-px overflow-hidden rounded-sm border border-white/10 bg-white/10 md:grid-cols-2 lg:grid-cols-4">
            {approach.map(([number, title, body]) => (
              <div key={number} className="bg-navy-950 p-6">
                <span className="font-display text-3xl text-gold-400">{number}</span>
                <h3 className="mt-3 font-display text-lg text-white">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/60">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Faculty ──────────────────────────────────────────────────────── */}
      <Section>
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <SectionHeading
              eyebrow={t("home.faculty.eyebrow")}
              title={t("home.faculty.title")}
              subtitle={t("home.faculty.subtitle")}
            />
            <div className="mt-6">
              <Notice title={t("common.verifiedNote")}>
                {t("home.faculty.note")}
              </Notice>
            </div>
            <Link
              href="/instructors"
              className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-navy-900 transition-colors hover:text-gold-700"
            >
              {t("home.faculty.cta")}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {facultyAreas.map((area) => (
              <div key={area.title} className="card-lux rounded-sm p-5">
                <area.icon className="h-5 w-5 text-gold-600" aria-hidden="true" />
                <h3 className="mt-3 text-sm font-bold leading-snug text-navy-900">
                  {area.title}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* ── Student stories ──────────────────────────────────────────────── */}
      <Section className="bg-ivory-dark/60 border-y border-navy-900/5">
        <div className="grid gap-10 lg:grid-cols-2">
          <SectionHeading
            eyebrow={t("home.stories.eyebrow")}
            title={t("home.stories.title")}
            subtitle={t("home.stories.subtitle")}
          />
          <div className="flex flex-col justify-center">
            <Notice title={t("stories.policy.title")}>
              {t("home.stories.note")}
            </Notice>
            <div className="mt-6 flex flex-wrap gap-4">
              <Link href="/student-stories" className="btn btn-navy">
                {t("common.viewDetails")}
              </Link>
              <Link href="/contact" className="btn btn-outline">
                {t("home.stories.cta")}
              </Link>
            </div>
          </div>
        </div>
      </Section>

      {/* ── News ─────────────────────────────────────────────────────────── */}
      <Section>
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading
            eyebrow={t("home.news.eyebrow")}
            title={t("home.news.title")}
            subtitle={t("home.news.subtitle")}
          />
          <Link
            href="/news"
            className="inline-flex shrink-0 items-center gap-2 text-sm font-bold text-navy-900 transition-colors hover:text-gold-700"
          >
            {t("home.news.cta")}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {news.map(([date, title, excerpt]) => (
            <article
              key={title}
              className="card-lux flex flex-col rounded-sm p-6"
            >
              <span className="inline-flex w-fit rounded-sm bg-gold-50 px-2 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-gold-700">
                {date}
              </span>
              <h3 className="mt-4 font-display text-lg leading-snug text-navy-900">
                {title}
              </h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-charcoal/70">
                {excerpt}
              </p>
              <p className="mt-4 text-[10px] font-bold uppercase tracking-[0.12em] text-charcoal/40">
                {t("news.status.draft")}
              </p>
            </article>
          ))}
        </div>
      </Section>

      <CtaBand
        eyebrow={t("home.cta.eyebrow")}
        title={t("home.cta.title")}
        body={t("home.cta.subtitle")}
        primaryLabel={t("home.cta.primary")}
        primaryHref="/admission"
        secondaryLabel={t("home.cta.secondary")}
        secondaryHref="/contact"
      />
    </>
  );
}
