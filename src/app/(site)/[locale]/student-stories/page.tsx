import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/json-ld";
import { StoriesView } from "@/components/views/stories-view";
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
  return staticPageMetadata("stories", locale);
}

export default async function StudentStoriesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const locale = resolveLocale((await params).locale);
  const t = getTranslator(locale);
  const seo = pageSeo.stories[locale];

  const jsonLd = graphSchema(
    organizationSchema(locale),
    webPageSchema({
      locale,
      path: "/student-stories",
      name: seo.title,
      description: seo.description,
    }),
    breadcrumbSchema(locale, [
      { name: t("nav.home"), path: "/" },
      { name: t("nav.stories"), path: "/student-stories" },
    ])
  );

  return (
    <>
      <JsonLd data={jsonLd} />
      <StoriesView />
    </>
  );
}
