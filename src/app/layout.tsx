import type { Metadata, Viewport } from "next";
import { Manrope, Playfair_Display, Noto_Sans_Myanmar } from "next/font/google";
import "./globals.css";
import { QueryProvider } from "@/components/providers/query-provider";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

const notoMyanmar = Noto_Sans_Myanmar({
  variable: "--font-myanmar",
  subsets: ["myanmar"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://oryx-training-center.vercel.app";

const defaultDescription =
  "ORYX Hospitality & Cruise Ship Training Center in Yangon, Myanmar. Practical, career-focused training in food & beverage, culinary arts, housekeeping, front office and cruise ship operations.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "ORYX Hospitality & Cruise Ship Training Center",
    template: "%s | ORYX Training Center",
  },
  description: defaultDescription,
  keywords: [
    "ORYX Training Center",
    "hospitality training Yangon",
    "cruise ship training Myanmar",
    "hotel operations course",
    "food and beverage service course",
    "culinary training Yangon",
    "housekeeping training",
  ],
  openGraph: {
    type: "website",
    siteName: "ORYX Hospitality & Cruise Ship Training Center",
    title: "ORYX Hospitality & Cruise Ship Training Center",
    description: defaultDescription,
    url: siteUrl,
    images: [
      {
        url: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80",
        width: 1200,
        height: 630,
        alt: "Hospitality training environment",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "ORYX Hospitality & Cruise Ship Training Center",
    description: defaultDescription,
  },
  icons: {
    icon: "/favicon.ico",
    apple: "/apple-icon.png",
  },
};

export const viewport: Viewport = {
  themeColor: "#0A2540",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${manrope.variable} ${playfair.variable} ${notoMyanmar.variable} antialiased`}
      >
        <QueryProvider>{children}</QueryProvider>
      </body>
    </html>
  );
}
