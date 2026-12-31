"use client";

import Image from "next/image";
import {
  ArrowRight,
  Award,
  BookOpen,
  BriefcaseBusiness,
  CalendarDays,
  Clock,
  GraduationCap,
  HandHeart,
  Languages,
  MapPin,
  Quote,
  Ship,
  Sparkles,
  Users,
} from "lucide-react";
import { useI18n } from "@/lib/i18n/provider";
import type { TranslationKey } from "@/lib/i18n/dictionary";
import { courses, getFeaturedCourses } from "@/content/courses";
import { instructors } from "@/content/instructors";
import { sitePhotos } from "@/content/media";
import { site } from "@/content/site";
import { CourseCard } from "@/components/site/course-card";
import { FeesTable } from "@/components/site/fees-table";
import { FaqList } from "@/components/site/faq-list";
import { HeroCarousel } from "@/components/site/hero-carousel";
import { LocaleLink } from "@/components/site/locale-link";
import { Photo } from "@/components/site/photo";
import {
  CheckItem,
  CtaBand,
  GoldRule,
  Notice,
  Section,
  SectionHeading,
  Stat,
} from "@/components/site/ui";

const faqKeys = ["fees", "hours", "where", "start", "apply"] as const;

export function HomeView() {
  const { t, pick, locale } = useI18n();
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
    { value: String(site.campuses), label: t("common.campuses") },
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

  const partners = [
    { src: "/images/partners/neo-mars.png", name: "Neo Mars International" },
    { src: "/images/partners/urban-company.png", name: "Urban Company" },
    {
      src: "/images/partners/phyu-sin-may.png",
      name: "Phyu Sin May General Services Co., Ltd.",
    },
    { src: "/images/partners/kaung-lab-san.jpg", name: "Kaung Lab San" },
  ];

  const faqs = faqKeys.map((key) => ({
    question: t(`home.faq.${key}.q` as TranslationKey),
    answer: t(`home.faq.${key}.a` as TranslationKey),
  }));

  const heroSlides = [
    {
      src: "/images/hero-practical.png",
      alt: "ORYX students practising practical hospitality training",
      title: t("home.hero.slide1Title"),
      label: t("common.photoPlaceholder"),
    },
    {
      src: "/images/hero-hands-on.png",
      alt: "ORYX students practising hands-on service skills",
      title: t("home.hero.slide2Title"),
      label: t("common.photoPlaceholder"),
    },
    {
      src: "/images/hero-trainer.png",
      alt: "ORYX trainer with students during practical training",
      title: t("home.hero.slide4Title"),
    },
  ];

  return (
    <>
      {/* ── Hero ─────────────────────────────────────────────────────────── */}
      <section className="bg-paper relative overflow-hidden text-navy-950">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-40 -top-32 h-[28rem] w-[28rem] rounded-full bg-navy-200/45 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 top-1/4 h-[26rem] w-[26rem] rounded-full bg-gold-200/45 blur-3xl"
        />

        <div className="container-site relative pb-10 pt-12 sm:pt-16 lg:pb-14 lg:pt-20">
          <div className="grid items-center gap-14 lg:grid-cols-[1.1fr_0.9fr]">
            <div>
              <p className="eyebrow">{t("home.hero.eyebrow")}</p>
              <h1 className="mt-5 max-w-2xl heading-balance font-display text-[2.1rem] font-semibold leading-[1.06] tracking-tight text-navy-950 sm:text-[2.5rem] lg:text-[3rem]">
                {t("home.hero.title")}
              </h1>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-charcoal/75 sm:text-lg">
                {t("home.hero.subtitle")}
              </p>

              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <LocaleLink href="/courses" className="btn btn-navy">
                  {t("home.hero.ctaPrimary")}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </LocaleLink>
                <LocaleLink href="/admission" className="btn btn-outline">
                  {t("home.hero.ctaSecondary")}
                </LocaleLink>
              </div>

              <p className="mt-6 inline-flex items-center gap-2 rounded-full border border-navy-900/10 bg-white/85 px-4 py-2 text-xs font-semibold text-navy-900 shadow-sm">
                <Clock className="h-3.5 w-3.5 text-gold-600" aria-hidden="true" />
                {pick(site.hours)}
              </p>

              <dl className="mt-10 grid max-w-lg grid-cols-3 gap-6 border-t border-navy-900/10 pt-6">
                <div>
                  <dt className="text-[10px] font-bold uppercase tracking-[0.14em] text-charcoal/50">
                    {t("home.hero.fact1Label")}
                  </dt>
                  <dd className="mt-1.5 text-sm font-semibold text-navy-950">
                    {t("home.hero.fact1Value")}
                  </dd>
                </div>
                <div>
                  <dt className="text-[10px] font-bold uppercase tracking-[0.14em] text-charcoal/50">
                    {t("home.hero.fact2Label")}
                  </dt>
                  <dd className="mt-1.5 text-sm font-semibold text-navy-950">
                    {t("home.hero.fact2Value")}
                  </dd>
                </div>
                <div>
                  <dt className="text-[10px] font-bold uppercase tracking-[0.14em] text-charcoal/50">
                    {t("home.hero.fact3Label")}
                  </dt>
                  <dd className="mt-1.5 text-sm font-semibold text-navy-950">
                    {t("home.hero.fact3Value")}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="relative mx-auto w-full max-w-md lg:max-w-none">
              <HeroCarousel
                slides={heroSlides}
                carouselLabel={t("home.hero.carouselLabel")}
                prevLabel={t("home.hero.prevSlide")}
                nextLabel={t("home.hero.nextSlide")}
                goToLabel={t("home.hero.goToSlide")}
              />
              <div className="absolute -right-4 top-1/2 z-10 hidden h-24 w-24 -translate-y-1/2 flex-col items-center justify-center rounded-full bg-gold-400 text-navy-950 shadow-[0_20px_40px_-18px_rgba(15,46,99,0.45)] ring-4 ring-white sm:flex lg:-right-5">
                <span className="font-display text-3xl font-semibold leading-none">
                  {site.campuses}
                </span>
                <span className="mt-1 text-center text-[9px] font-bold uppercase tracking-[0.12em] text-navy-900/75">
                  {locale === "my" ? "ကျောင်းဝင်း" : "Campuses"}
                </span>
              </div>
            </div>
          </div>

          {/* Stats card overlapping the hero */}
          <div className="mt-14 rounded-[1.75rem] border border-navy-900/10 bg-card p-6 text-charcoal shadow-warm sm:p-8">
            <div className="grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-3 lg:grid-cols-5">
              {stats.map((stat, index) => (
                <div
                  key={stat.label}
                  className={
                    index === 0
                      ? "col-span-2 border-navy-900/10 sm:col-span-1 sm:border-r sm:pr-4"
                      : index < stats.length - 1
                        ? "lg:border-r lg:border-navy-900/10 lg:pr-4"
                        : undefined
                  }
                >
                  <Stat value={stat.value} label={stat.label} hint={stat.hint} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── About ────────────────────────────────────────────────────────── */}
      <Section>
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="relative order-2 lg:order-1 lg:col-span-5">
            <div className="relative aspect-[5/4] overflow-hidden rounded-[2rem] bg-navy-950 shadow-warm">
              <Photo
                src={sitePhotos.homeIntro.src}
                alt={pick(sitePhotos.homeIntro.alt)}
                label={t("common.photoPlaceholder")}
                sizes="(min-width: 1024px) 38vw, 100vw"
              />
            </div>
            <div className="absolute -bottom-7 -right-3 hidden max-w-[15rem] rounded-[1.5rem] bg-gold-600 p-6 text-white shadow-warm sm:block">
              <Sparkles className="h-5 w-5 text-gold-200" aria-hidden="true" />
              <p className="mt-3 font-display text-lg leading-snug">
                {t("home.intro.point1")}
              </p>
            </div>
          </div>

          <div className="order-1 lg:order-2 lg:col-span-7 lg:pl-6">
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

            <ul className="mt-8 grid gap-3.5 sm:grid-cols-2">
              <CheckItem>{t("home.intro.point1")}</CheckItem>
              <CheckItem>{t("home.intro.point2")}</CheckItem>
              <CheckItem>{t("home.intro.point3")}</CheckItem>
              <CheckItem>{t("home.intro.point4")}</CheckItem>
            </ul>

            <LocaleLink
              href="/about"
              className="mt-9 inline-flex items-center gap-2 rounded-full bg-navy-950 px-5 py-2.5 text-sm font-bold text-ivory transition-colors hover:bg-gold-600"
            >
              {t("home.intro.cta")}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </LocaleLink>
          </div>
        </div>
      </Section>

      {/* ── Programs ─────────────────────────────────────────────────────── */}
      <Section
        className="border-y border-navy-900/10 bg-ivory-dark/60"
        id="programs"
      >
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading
            eyebrow={t("home.courses.eyebrow")}
            title={t("home.courses.title")}
            subtitle={t("home.courses.subtitle")}
          />
          <LocaleLink
            href="/courses"
            className="inline-flex shrink-0 items-center gap-2 rounded-full border border-navy-900/20 px-4 py-2 text-sm font-bold text-navy-950 transition-colors hover:border-gold-500 hover:text-gold-700"
          >
            {t("home.courses.cta")}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </LocaleLink>
        </div>

        <div className="mt-10 space-y-6">
          {featured[0] ? <CourseCard course={featured[0]} featured /> : null}
          <div className="grid gap-6 md:grid-cols-2">
            {featured.slice(1).map((course) => (
              <CourseCard key={course.slug} course={course} />
            ))}
          </div>
        </div>

        <p className="mt-6 text-xs leading-relaxed text-charcoal/55">
          {t("courses.feeNote")}
        </p>
      </Section>

      {/* ── Fees ─────────────────────────────────────────────────────────── */}
      <Section id="fees" className="bg-paper">
        <div className="grid gap-10 lg:grid-cols-[0.78fr_1.22fr] lg:items-start">
          <div className="lg:sticky lg:top-32">
            <SectionHeading
              eyebrow={t("fees.eyebrow")}
              title={t("fees.title")}
              subtitle={t("fees.subtitle")}
            />
          </div>
          <div>
            <FeesTable />
            <p className="mt-5 text-xs leading-relaxed text-charcoal/60">
              {t("fees.note")}
            </p>
          </div>
        </div>
      </Section>

      {/* ── Why ORYX ─────────────────────────────────────────────────────── */}
      <Section className="border-t border-navy-900/10 bg-ivory-dark/60">
        <SectionHeading
          eyebrow={t("home.why.eyebrow")}
          title={t("home.why.title")}
          subtitle={t("home.why.subtitle")}
        />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {focus.map((item, index) => {
            const dark = index === 0;
            return (
              <div
                key={item.title}
                className={`relative overflow-hidden rounded-[1.75rem] p-6 sm:p-7 ${
                  dark
                    ? "bg-navy-950 text-ivory shadow-warm"
                    : "border border-navy-900/10 bg-card"
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`absolute right-5 top-4 font-display text-5xl font-semibold leading-none ${
                    dark ? "text-white/10" : "text-gold-200/70"
                  }`}
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span
                  className={`inline-flex h-11 w-11 items-center justify-center rounded-2xl ${
                    dark
                      ? "bg-white/10 text-gold-300"
                      : "bg-gold-100 text-gold-700"
                  }`}
                >
                  <item.icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3
                  className={`mt-5 font-display text-xl font-semibold leading-snug ${
                    dark ? "text-ivory" : "text-navy-950"
                  }`}
                >
                  {item.title}
                </h3>
                <p
                  className={`mt-2 text-sm leading-relaxed ${
                    dark ? "text-ivory/65" : "text-charcoal/70"
                  }`}
                >
                  {item.body}
                </p>
              </div>
            );
          })}
        </div>
      </Section>

      {/* ── Approach ─────────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-navy-950 py-16 text-ivory sm:py-20 lg:py-28">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 top-0 h-96 w-96 rounded-full bg-gold-500/15 blur-3xl"
        />
        <div className="container-site relative">
          <SectionHeading
            eyebrow={t("home.approach.eyebrow")}
            title={t("home.approach.title")}
            subtitle={t("home.approach.subtitle")}
            light
          />
          <ol className="mt-14 grid gap-10 md:grid-cols-2 lg:grid-cols-4">
            {approach.map(([number, title, body]) => (
              <li
                key={number}
                className="relative border-t border-white/15 pt-8"
              >
                <span
                  aria-hidden="true"
                  className="absolute -top-[7px] left-0 h-3.5 w-3.5 rounded-full border-2 border-gold-400 bg-navy-950"
                />
                <span className="font-display text-5xl font-semibold leading-none text-outline-warm">
                  {number}
                </span>
                <h3 className="mt-4 font-display text-xl font-semibold text-ivory">
                  {title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ivory/65">
                  {body}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ── Faculty ──────────────────────────────────────────────────────── */}
      <Section>
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <SectionHeading
              eyebrow={t("home.faculty.eyebrow")}
              title={t("home.faculty.title")}
              subtitle={t("home.faculty.subtitle")}
            />
            <div className="mt-7">
              <Notice title={t("common.verifiedNote")}>
                {t("home.faculty.note")}
              </Notice>
            </div>
            <LocaleLink
              href="/instructors"
              className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-navy-950 transition-colors hover:text-gold-700"
            >
              {t("home.faculty.cta")}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </LocaleLink>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {facultyAreas.map((area, index) => (
              <div
                key={area.title}
                className={`rounded-[1.75rem] border p-6 ${
                  index % 2 === 1
                    ? "border-gold-300/60 bg-gold-50/70"
                    : "border-navy-900/10 bg-card"
                }`}
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-navy-950 text-gold-300">
                  <area.icon className="h-4.5 w-4.5" aria-hidden="true" />
                </span>
                <h3 className="mt-4 font-display text-lg font-semibold leading-snug text-navy-950">
                  {area.title}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* ── FAQ ──────────────────────────────────────────────────────────── */}
      <Section className="border-y border-navy-900/10 bg-ivory-dark/60" id="faq">
        <div className="grid gap-10 lg:grid-cols-[0.78fr_1.22fr] lg:items-start">
          <div className="lg:sticky lg:top-32">
            <SectionHeading
              eyebrow={t("home.faq.eyebrow")}
              title={t("home.faq.title")}
              subtitle={t("home.faq.subtitle")}
            />
          </div>
          <FaqList items={faqs} />
        </div>
      </Section>

      {/* ── Student stories ──────────────────────────────────────────────── */}
      <Section>
        <div className="grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <SectionHeading
            eyebrow={t("home.stories.eyebrow")}
            title={t("home.stories.title")}
            subtitle={t("home.stories.subtitle")}
          />
          <div className="relative overflow-hidden rounded-[2rem] border border-gold-300/60 bg-gold-50 p-8 sm:p-10">
            <Quote
              className="absolute -right-3 -top-3 h-24 w-24 text-gold-200/70"
              aria-hidden="true"
            />
            <h3 className="relative font-display text-2xl font-semibold text-navy-950">
              {t("stories.policy.title")}
            </h3>
            <p className="relative mt-3 text-sm leading-relaxed text-charcoal/70">
              {t("home.stories.note")}
            </p>
            <div className="relative mt-7 flex flex-wrap gap-3">
              <LocaleLink href="/student-stories" className="btn btn-navy">
                {t("common.viewDetails")}
              </LocaleLink>
              <LocaleLink href="/contact" className="btn btn-outline">
                {t("home.stories.cta")}
              </LocaleLink>
            </div>
          </div>
        </div>
      </Section>

      {/* ── Partners ──────────────────────────────────────────────────────── */}
      <Section className="border-y border-navy-900/10 bg-paper">
        <SectionHeading
          eyebrow={t("home.partners.eyebrow")}
          title={t("home.partners.title")}
          subtitle={t("home.partners.subtitle")}
          align="center"
        />
        <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4 sm:gap-6">
          {partners.map((partner) => (
            <div
              key={partner.src}
              className="flex min-h-32 items-center justify-center rounded-2xl border border-navy-900/10 bg-white px-4 py-6 shadow-sm sm:min-h-40 sm:px-6"
            >
              <Image
                src={partner.src}
                alt={partner.name}
                width={320}
                height={160}
                className="max-h-24 w-full object-contain"
                loading="lazy"
              />
            </div>
          ))}
        </div>
      </Section>

      {/* ── News ─────────────────────────────────────────────────────────── */}
      <Section className="border-t border-navy-900/10 bg-ivory-dark/60">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading
            eyebrow={t("home.news.eyebrow")}
            title={t("home.news.title")}
            subtitle={t("home.news.subtitle")}
          />
          <LocaleLink
            href="/news"
            className="inline-flex shrink-0 items-center gap-2 rounded-full border border-navy-900/20 px-4 py-2 text-sm font-bold text-navy-950 transition-colors hover:border-gold-500 hover:text-gold-700"
          >
            {t("home.news.cta")}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </LocaleLink>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {news.map(([date, title, excerpt], index) => (
            <article
              key={title}
              className="relative flex flex-col overflow-hidden rounded-[1.75rem] border border-navy-900/10 bg-card p-6 sm:p-7"
            >
              <span
                aria-hidden="true"
                className="font-display text-5xl font-semibold leading-none text-gold-200/80"
              >
                {String(index + 1).padStart(2, "0")}
              </span>
              <p className="mt-5 flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.1em] text-gold-700">
                <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" />
                {date}
              </p>
              <h3 className="mt-3 font-display text-xl font-semibold leading-snug text-navy-950">
                {title}
              </h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-charcoal/70">
                {excerpt}
              </p>
              <p className="mt-5 text-[10px] font-bold uppercase tracking-[0.12em] text-charcoal/45">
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
