import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/seo/json-ld";
import { CourseDetailView } from "@/components/views/course-detail-view";
import { LOCALES } from "@/lib/i18n/config";
import { courses, getCourse } from "@/content/courses";
import { getPicker, getTranslator, resolveLocale } from "@/lib/i18n/server";
import { buildPageMetadata } from "@/lib/seo/metadata";
import {
  breadcrumbSchema,
  courseFaqs,
  courseSchema,
  faqPageSchema,
  graphSchema,
  organizationSchema,
  webPageSchema,
} from "@/lib/seo/schema";

export function generateStaticParams() {
  return LOCALES.flatMap((locale) =>
    courses.map((course) => ({ locale, slug: course.slug }))
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale, slug } = await params;
  const locale = resolveLocale(rawLocale);
  const course = getCourse(slug);

  if (!course) {
    return { title: locale === "en" ? "Course not found" : "သင်တန်း မတွေ့ပါ" };
  }

  const pick = getPicker(locale);
  const title =
    locale === "en"
      ? `${pick(course.title)} Course in Yangon`
      : `${pick(course.title)} သင်တန်း — ရန်ကုန်`;
  return buildPageMetadata({
    locale,
    path: `/courses/${course.slug}`,
    title,
    description: pick(course.summary),
    type: "article",
  });
}

export default async function CourseDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: rawLocale, slug } = await params;
  const locale = resolveLocale(rawLocale);
  const course = getCourse(slug);

  if (!course) notFound();

  const t = getTranslator(locale);
  const pick = getPicker(locale);
  const title = pick(course.title);

  const jsonLd = graphSchema(
    organizationSchema(locale),
    webPageSchema({
      locale,
      path: `/courses/${course.slug}`,
      name: title,
      description: pick(course.summary),
    }),
    courseSchema(course, locale),
    faqPageSchema(courseFaqs(course, locale)),
    breadcrumbSchema(locale, [
      { name: t("nav.home"), path: "/" },
      { name: t("nav.courses"), path: "/courses" },
      { name: title, path: `/courses/${course.slug}` },
    ])
  );

  return (
    <>
      <JsonLd data={jsonLd} />
      <CourseDetailView course={course} />
    </>
  );
}
