import type { Metadata } from "next";
import type { Locale } from "@/lib/i18n/config";
import { absoluteUrl, languageAlternates, SITE_NAME } from "./config";

type PageMetadataInput = {
  locale: Locale;
  /** Logical site path without locale prefix, e.g. "/courses". */
  path: string;
  title: string;
  description: string;
  /** Use the title verbatim instead of applying the layout template. */
  absoluteTitle?: boolean;
  type?: "website" | "article";
  image?: string;
  imageAlt?: string;
};

export function buildPageMetadata({
  locale,
  path,
  title,
  description,
  absoluteTitle = false,
  type = "website",
  image,
  imageAlt,
}: PageMetadataInput): Metadata {
  const url = absoluteUrl(locale, path);
  const fullTitle = absoluteTitle ? title : `${title} | ORYX Training Center`;

  const images = image
    ? [{ url: image, width: 1200, height: 630, alt: imageAlt ?? title }]
    : undefined;

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: {
      canonical: url,
      languages: languageAlternates(path),
    },
    openGraph: {
      type,
      locale: locale === "my" ? "my_MM" : "en_US",
      siteName: SITE_NAME,
      title: fullTitle,
      description,
      url,
      ...(images ? { images } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      ...(images ? { images: images.map((item) => item.url) } : {}),
    },
  };
}
