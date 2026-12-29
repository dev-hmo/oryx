"use client";

import { LocaleLink } from "@/components/site/locale-link";
import { useI18n } from "@/lib/i18n/provider";

export default function LocaleNotFound() {
  const { locale } = useI18n();
  const my = locale === "my";

  return (
    <div className="bg-paper">
      <div className="container-site flex min-h-[55vh] flex-col items-start justify-center py-20">
        <p className="eyebrow">404</p>
        <h1 className="mt-4 font-display text-4xl leading-tight text-navy-900 sm:text-5xl">
          {my ? "စာမျက်နှာ မတွေ့ပါ" : "Page not found"}
        </h1>
        <p className="mt-4 max-w-lg leading-relaxed text-charcoal/70">
          {my
            ? "သင်ရှာနေသော စာမျက်နှာ မတွေ့ပါ သို့မဟုတ် ရွှေ့ပြောင်းသွားပါပြီ။ ပင်မစာမျက်နှာသို့ ပြန်သွားပါ သို့မဟုတ် သင်တန်းများကို ကြည့်ရှုပါ။"
            : "The page you are looking for does not exist or has moved. Return to the homepage or explore our courses."}
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <LocaleLink href="/" className="btn btn-navy">
            {my ? "ပင်မစာမျက်နှာ" : "Back to homepage"}
          </LocaleLink>
          <LocaleLink href="/courses" className="btn btn-outline">
            {my ? "သင်တန်းများကြည့်ရန်" : "View courses"}
          </LocaleLink>
        </div>
      </div>
    </div>
  );
}
