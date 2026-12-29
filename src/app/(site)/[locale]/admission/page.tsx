import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/json-ld";
import { AdmissionView } from "@/components/views/admission-view";
import { courses } from "@/content/courses";
import { getTranslator, resolveLocale } from "@/lib/i18n/server";
import { pageSeo, staticPageMetadata } from "@/lib/seo/pages";
import {
  breadcrumbSchema,
  faqPageSchema,
  graphSchema,
  homeFaqs,
  webPageSchema,
} from "@/lib/seo/schema";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const locale = resolveLocale((await params).locale);
  return staticPageMetadata("admission", locale);
}

export default async function AdmissionPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ course?: string }>;
}) {
  const locale = resolveLocale((await params).locale);
  const { course } = await searchParams;
  const defaultCourse =
    course && courses.some((item) => item.slug === course) ? course : "";
  const t = getTranslator(locale);
  const seo = pageSeo.admission[locale];

  const jsonLd = graphSchema(
    webPageSchema({
      locale,
      path: "/admission",
      name: seo.title,
      description: seo.description,
    }),
    faqPageSchema(homeFaqs(locale)),
    breadcrumbSchema(locale, [
      { name: t("nav.home"), path: "/" },
      { name: t("nav.admission"), path: "/admission" },
    ])
  );

  return (
    <>
      <JsonLd data={jsonLd} />
      <AdmissionView defaultCourse={defaultCourse} />
    </>
  );
}
