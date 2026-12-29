"use client";

import { MessageCircle, Phone, Send } from "lucide-react";
import { useI18n } from "@/lib/i18n/provider";
import { site, telHref, viberHref } from "@/content/site";
import { LocaleLink } from "./locale-link";

/** Sticky call-to-action bar for mobile visitors. */
export function MobileCta() {
  const { t } = useI18n();

  return (
    <nav
      aria-label={t("nav.contact")}
      className="fixed inset-x-0 bottom-0 z-40 border-t border-navy-900/10 bg-ivory/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-xl lg:hidden"
    >
      <div className="grid grid-cols-3 gap-1 p-1.5 text-center text-xs font-bold">
        <a
          href={telHref(site.phones[0])}
          className="flex flex-col items-center gap-0.5 rounded-2xl px-2 py-2 text-navy-950"
        >
          <Phone className="h-4 w-4 text-gold-600" aria-hidden="true" />
          {t("common.callNow")}
        </a>
        <a
          href={viberHref()}
          className="flex flex-col items-center gap-0.5 rounded-2xl px-2 py-2 text-navy-950"
        >
          <MessageCircle className="h-4 w-4 text-gold-600" aria-hidden="true" />
          Viber
        </a>
        <LocaleLink
          href="/admission"
          className="flex flex-col items-center gap-0.5 rounded-2xl bg-gold-600 px-2 py-2 text-white"
        >
          <Send className="h-4 w-4" aria-hidden="true" />
          {t("nav.applyNow")}
        </LocaleLink>
      </div>
    </nav>
  );
}
