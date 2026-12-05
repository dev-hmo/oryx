import type { Metadata } from "next";
import { HomeView } from "@/components/views/home-view";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: {
    absolute: "ORYX Hospitality & Cruise Ship Training Center | Yangon, Myanmar",
  },
  description:
    "Professional hospitality and cruise ship training in Yangon, Myanmar. Career-focused courses in food & beverage service, culinary arts, housekeeping, hotel operations and cruise ship careers.",
  alternates: { canonical: "/" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "EducationalOrganization",
  name: site.name,
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://oryx-training-center.vercel.app",
  logo:
    (process.env.NEXT_PUBLIC_SITE_URL ?? "https://oryx-training-center.vercel.app") +
    "/oryx-logo.png",
  description:
    "Hospitality and cruise ship training center in Yangon, Myanmar.",
  telephone: site.phones,
  address: {
    "@type": "PostalAddress",
    streetAddress: "Asia Plaza",
    addressLocality: "Kyauktada Township",
    addressRegion: "Yangon",
    addressCountry: "MM",
  },
  areaServed: "Myanmar",
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <HomeView />
    </>
  );
}
