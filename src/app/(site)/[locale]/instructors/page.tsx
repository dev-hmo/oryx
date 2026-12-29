import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/json-ld";
import { InstructorsView } from "@/components/views/instructors-view";
import { getTranslator, resolveLocale } from "@/lib/i18n/server";
import { pageSeo, staticPageMetadata } from "@/lib/seo/pages";
import {
  breadcrumbSchema,
  graphSchema,
  instructorSchema,
  organizationSchema,
  webPageSchema,
} from "@/lib/seo/schema";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const locale = resolveLocale((await params).locale);
  return staticPageMetadata("instructors", locale);
}

export default async function InstructorsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const locale = resolveLocale((await params).locale);
  const t = getTranslator(locale);
  const seo = pageSeo.instructors[locale];

  const jsonLd = graphSchema(
    organizationSchema(locale),
    webPageSchema({
      locale,
      path: "/instructors",
      name: seo.title,
      description: seo.description,
    }),
    ...instructorSchema(locale),
    breadcrumbSchema(locale, [
      { name: t("nav.home"), path: "/" },
      { name: t("nav.instructors"), path: "/instructors" },
    ])
  );

  return (
    <>
      <JsonLd data={jsonLd} />
      <InstructorsView />
    </>
  );
}
