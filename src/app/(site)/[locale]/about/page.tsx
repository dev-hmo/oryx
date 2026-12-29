import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/json-ld";
import { AboutView } from "@/components/views/about-view";
import { resolveLocale, getTranslator } from "@/lib/i18n/server";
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
  return staticPageMetadata("about", locale);
}

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const locale = resolveLocale((await params).locale);
  const t = getTranslator(locale);
  const seo = pageSeo.about[locale];

  const jsonLd = graphSchema(
    organizationSchema(locale),
    webPageSchema({
      locale,
      path: "/about",
      type: "AboutPage",
      name: seo.title,
      description: seo.description,
    }),
    breadcrumbSchema(locale, [
      { name: t("nav.home"), path: "/" },
      { name: t("nav.about"), path: "/about" },
    ])
  );

  return (
    <>
      <JsonLd data={jsonLd} />
      <AboutView />
    </>
  );
}
