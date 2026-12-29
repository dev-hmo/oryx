import type { Metadata, Viewport } from "next";
import "../../globals.css";
import "@fontsource-variable/fraunces/index.css";
import "@fontsource-variable/manrope/index.css";
import "@fontsource-variable/noto-sans-myanmar/index.css";
import "@fontsource/noto-serif-myanmar/400.css";
import "@fontsource/noto-serif-myanmar/500.css";
import "@fontsource/noto-serif-myanmar/600.css";
import "@fontsource/noto-serif-myanmar/700.css";
import { SiteShell } from "@/components/site/shell";
import { LOCALES } from "@/lib/i18n/config";
import { resolveLocale } from "@/lib/i18n/server";
import { SITE_NAME, SITE_URL } from "@/lib/seo/config";

const defaultDescription =
  "ORYX Hospitality & Cruise Ship Training Center in Yangon, Myanmar. Practical, career-focused training in housekeeping, food & beverage service, front office, kitchen production and cruise ship operations.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_NAME,
    template: "%s | ORYX Training Center",
  },
  description: defaultDescription,
  applicationName: "ORYX Training Center",
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  alternates: {
    canonical: SITE_URL,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "my_MM",
    siteName: SITE_NAME,
    title: SITE_NAME,
    description: defaultDescription,
    url: SITE_URL,
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_NAME,
    description: defaultDescription,
  },
  icons: {
    icon: "/favicon.ico",
    apple: "/apple-icon.png",
  },
  formatDetection: { telephone: true },
};

export const viewport: Viewport = {
  themeColor: "#143a36",
  width: "device-width",
  initialScale: 1,
};

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale = resolveLocale(rawLocale);

  return (
    <html lang={locale} suppressHydrationWarning>
      <body className="antialiased">
        <SiteShell initialLocale={locale}>{children}</SiteShell>
      </body>
    </html>
  );
}
