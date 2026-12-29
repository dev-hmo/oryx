import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/json-ld";
import { NewsView } from "@/components/views/news-view";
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
  return staticPageMetadata("news", locale);
}

export default async function NewsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const locale = resolveLocale((await params).locale);
  const t = getTranslator(locale);
  const seo = pageSeo.news[locale];

  const jsonLd = graphSchema(
    organizationSchema(locale),
    webPageSchema({
      locale,
      path: "/news",
      type: "CollectionPage",
      name: seo.title,
      description: seo.description,
    }),
    breadcrumbSchema(locale, [
      { name: t("nav.home"), path: "/" },
      { name: t("nav.news"), path: "/news" },
    ])
  );

  return (
    <>
      <JsonLd data={jsonLd} />
      <NewsView />
    </>
  );
}
