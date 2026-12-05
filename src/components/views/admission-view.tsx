"use client";

import Link from "next/link";
import { ArrowRight, CheckCircle2, MessageCircle, Phone } from "lucide-react";
import { useI18n } from "@/lib/i18n/provider";
import { site, telHref, whatsappHref } from "@/content/site";
import { InquiryForm } from "@/components/site/inquiry-form";
import { GoldRule, Notice, PageHero, Section } from "@/components/site/ui";

export function AdmissionView({ defaultCourse = "" }: { defaultCourse?: string }) {
  const { t } = useI18n();

  const steps = [
    [t("admission.step1Title"), t("admission.step1Desc")],
    [t("admission.step2Title"), t("admission.step2Desc")],
    [t("admission.step3Title"), t("admission.step3Desc")],
    [t("admission.step4Title"), t("admission.step4Desc")],
  ];

  return (
    <>
      <PageHero
        eyebrow={t("admission.hero.eyebrow")}
        title={t("admission.hero.title")}
        subtitle={t("admission.hero.subtitle")}
      />

      <Section>
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
          <div>
            <h2 className="font-display text-2xl text-navy-900">
              {t("admission.steps.title")}
            </h2>
            <GoldRule className="mt-4" />

            <ol className="mt-6 space-y-6">
              {steps.map(([title, body], index) => (
                <li key={title} className="flex gap-4">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-navy-950 font-display text-sm text-gold-300">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="text-sm font-bold text-navy-900">{title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-charcoal/70">{body}</p>
                  </div>
                </li>
              ))}
            </ol>

            <div className="mt-8">
              <Notice tone="navy" title={t("common.feeNote")}>
                {t("courses.feeNote")}
              </Notice>
            </div>

            <div className="mt-6 rounded-sm border border-navy-900/10 bg-white p-5">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-gold-700">
                {t("common.contactUs")}
              </p>
              <div className="mt-3 space-y-2 text-sm">
                {site.phones.map((phone) => (
                  <a
                    key={phone}
                    href={telHref(phone)}
                    className="flex items-center gap-2 font-semibold text-navy-900 hover:text-gold-700"
                  >
                    <Phone className="h-4 w-4 text-gold-600" aria-hidden="true" />
                    {phone}
                  </a>
                ))}
                <a
                  href={whatsappHref()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 font-semibold text-navy-900 hover:text-gold-700"
                >
                  <MessageCircle className="h-4 w-4 text-gold-600" aria-hidden="true" />
                  WhatsApp · {site.whatsapp}
                </a>
              </div>
            </div>

            <Link
              href="/courses"
              className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-navy-900 hover:text-gold-700"
            >
              {t("common.viewAllCourses")}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="rounded-sm border border-navy-900/10 bg-white p-6 sm:p-8">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="font-display text-2xl text-navy-900">
                  {t("admission.form.title")}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-charcoal/65">
                  {t("admission.form.subtitle")}
                </p>
              </div>
              <CheckCircle2 className="hidden h-8 w-8 shrink-0 text-gold-500 sm:block" aria-hidden="true" />
            </div>
            <div className="mt-6">
              <InquiryForm defaultCourse={defaultCourse} />
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
