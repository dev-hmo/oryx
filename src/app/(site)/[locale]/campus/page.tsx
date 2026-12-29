import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/json-ld";
import { CampusView } from "@/components/views/campus-view";
import { getTranslator, resolveLocale } from "@/lib/i18n/server";
import { pageSeo, staticPageMetadata } from "@/lib/seo/pages";
import {
  breadcrumbSchema,
  graphSchema,
  organizationSchema,
  webPageSchema,
} from "@/lib/seo/schema";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const locale = resolveLocale((await params).locale);
  return staticPageMetadata("campus", locale);
}

export default async function CampusPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const locale = resolveLocale((await params).locale);
  const t = getTranslator(locale);
  const seo = pageSeo.campus[locale];

  const jsonLd = graphSchema(
    organizationSchema(locale),
    webPageSchema({
      locale,
      path: "/campus",
      name: seo.title,
      description: seo.description,
    }),
    breadcrumbSchema(locale, [
      { name: t("nav.home"), path: "/" },
      { name: t("nav.campus"), path: "/campus" },
    ])
  );

  return (
    <>
      <JsonLd data={jsonLd} />
      <CampusView />
    </>
  );
}
