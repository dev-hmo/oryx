import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";
import "@fontsource-variable/fraunces/index.css";
import "@fontsource-variable/manrope/index.css";
import "@fontsource-variable/noto-sans-myanmar/index.css";
import "@fontsource/noto-serif-myanmar/600.css";

export const metadata: Metadata = {
  title: "စာမျက်နှာ မတွေ့ပါ | Page not found — ORYX Training Center",
  description: "The page you are looking for does not exist or has moved.",
  robots: { index: false, follow: true },
};

/**
 * Global 404 used because the app has multiple root layouts (public site and
 * admin). Unknown public paths and thrown notFound() calls render this page.
 */
export default function GlobalNotFound() {
  return (
    <html lang="my">
      <body className="bg-ivory text-charcoal antialiased">
        <main className="container-site relative flex min-h-screen flex-col items-start justify-center overflow-hidden py-20">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -right-8 top-1/2 hidden -translate-y-1/2 select-none font-display text-[22rem] font-semibold leading-none text-navy-950/[0.05] lg:block"
          >
            404
          </span>
          <p className="eyebrow">404</p>
          <h1 className="mt-5 font-display text-4xl font-semibold leading-snug text-navy-950 sm:text-5xl">
            စာမျက်နှာ မတွေ့ပါ
          </h1>
          <p className="mt-2 text-lg font-semibold text-gold-700">
            Page not found
          </p>
          <p className="mt-4 max-w-lg leading-relaxed text-charcoal/70">
            သင်ရှာနေသော စာမျက်နှာ မတွေ့ပါ သို့မဟုတ် ရွှေ့ပြောင်းသွားပါပြီ။
            The page you are looking for does not exist or has moved.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/" className="btn btn-navy">
              ပင်မစာမျက်နှာ
            </Link>
            <Link href="/en" className="btn btn-outline">
              English home
            </Link>
            <Link href="/courses" className="btn btn-outline">
              သင်တန်းများ
            </Link>
          </div>
        </main>
      </body>
    </html>
  );
}
