import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/json-ld";
import { ContactView } from "@/components/views/contact-view";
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
  return staticPageMetadata("contact", locale);
}

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const locale = resolveLocale((await params).locale);
  const t = getTranslator(locale);
  const seo = pageSeo.contact[locale];

  const jsonLd = graphSchema(
    organizationSchema(locale),
    webPageSchema({
      locale,
      path: "/contact",
      type: "ContactPage",
      name: seo.title,
      description: seo.description,
    }),
    breadcrumbSchema(locale, [
      { name: t("nav.home"), path: "/" },
      { name: t("nav.contact"), path: "/contact" },
    ])
  );

  return (
    <>
      <JsonLd data={jsonLd} />
      <ContactView />
    </>
  );
}
