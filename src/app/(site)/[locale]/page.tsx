import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/json-ld";
import { HomeView } from "@/components/views/home-view";
import { resolveLocale } from "@/lib/i18n/server";
import { staticPageMetadata } from "@/lib/seo/pages";
import { pageSeo } from "@/lib/seo/pages";
import {
  faqPageSchema,
  graphSchema,
  homeFaqs,
  organizationSchema,
  webPageSchema,
  websiteSchema,
} from "@/lib/seo/schema";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const locale = resolveLocale((await params).locale);
  return staticPageMetadata("home", locale);
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const locale = resolveLocale((await params).locale);
  const seo = pageSeo.home[locale];

  const jsonLd = graphSchema(
    organizationSchema(locale),
    websiteSchema(locale),
    webPageSchema({
      locale,
      path: "/",
      name: seo.title,
      description: seo.description,
    }),
    faqPageSchema(homeFaqs(locale))
  );

  return (
    <>
      <JsonLd data={jsonLd} />
      <HomeView />
    </>
  );
}
