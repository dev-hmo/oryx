import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/json-ld";
import { CoursesView } from "@/components/views/courses-view";
import { courses } from "@/content/courses";
import { getPicker, getTranslator, resolveLocale } from "@/lib/i18n/server";
import { pageSeo, staticPageMetadata } from "@/lib/seo/pages";
import {
  breadcrumbSchema,
  graphSchema,
  itemListSchema,
  organizationSchema,
  webPageSchema,
} from "@/lib/seo/schema";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const locale = resolveLocale((await params).locale);
  return staticPageMetadata("courses", locale);
}

export default async function CoursesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const locale = resolveLocale((await params).locale);
  const t = getTranslator(locale);
  const pick = getPicker(locale);
  const seo = pageSeo.courses[locale];

  const jsonLd = graphSchema(
    organizationSchema(locale),
    webPageSchema({
      locale,
      path: "/courses",
      type: "CollectionPage",
      name: seo.title,
      description: seo.description,
    }),
    itemListSchema(
      locale,
      courses.map((course) => ({
        name: pick(course.title),
        path: `/courses/${course.slug}`,
      }))
    ),
    breadcrumbSchema(locale, [
      { name: t("nav.home"), path: "/" },
      { name: t("nav.courses"), path: "/courses" },
    ])
  );

  return (
    <>
      <JsonLd data={jsonLd} />
      <CoursesView />
    </>
  );
}
