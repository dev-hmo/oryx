"use client";

import { ArrowRight, CheckCircle2, MessageCircle, Phone } from "lucide-react";
import { useI18n } from "@/lib/i18n/provider";
import { site, telHref, whatsappHref } from "@/content/site";
import { InquiryForm } from "@/components/site/inquiry-form";
import { FeesTable } from "@/components/site/fees-table";
import { GoldRule, Notice, PageHero, Section, SectionHeading } from "@/components/site/ui";
import { LocaleLink } from "@/components/site/locale-link";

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
        breadcrumbs={[
          { name: t("nav.home"), href: "/" },
          { name: t("nav.admission") },
        ]}
      />

      <Section>
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
          <div>
            <h2 className="font-display text-2xl font-semibold text-navy-950 sm:text-3xl">
              {t("admission.steps.title")}
            </h2>
            <GoldRule className="mt-4" />

            <ol className="mt-7 space-y-4">
              {steps.map(([title, body], index) => (
                <li
                  key={title}
                  className="flex gap-4 rounded-2xl border border-navy-900/10 bg-card p-5"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-navy-950 font-display text-sm font-semibold text-gold-300">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="text-sm font-bold text-navy-950">{title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-charcoal/70">
                      {body}
                    </p>
                  </div>
                </li>
              ))}
            </ol>

            <div className="mt-7">
              <Notice tone="navy" title={t("common.feeNote")}>
                {t("courses.feeNote")}
              </Notice>
            </div>

            <div className="mt-5 rounded-[1.75rem] bg-navy-950 p-6 text-ivory">
              <p className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.16em] text-gold-300">
                <span
                  aria-hidden="true"
                  className="inline-block h-1.5 w-1.5 rotate-45 bg-gold-400"
                />
                {t("common.contactUs")}
              </p>
              <div className="mt-4 space-y-3 text-sm">
                {site.phones.map((phone) => (
                  <a
                    key={phone}
                    href={telHref(phone)}
                    className="flex items-center gap-2.5 font-display text-xl font-semibold text-ivory transition-colors hover:text-gold-300"
                  >
                    <Phone className="h-4 w-4 text-gold-300" aria-hidden="true" />
                    {phone}
                  </a>
                ))}
                <a
                  href={whatsappHref()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 text-sm font-semibold text-ivory/75 transition-colors hover:text-gold-300"
                >
                  <MessageCircle className="h-4 w-4 text-gold-300" aria-hidden="true" />
                  WhatsApp · {site.whatsapp}
                </a>
              </div>
            </div>

            <LocaleLink
              href="/courses"
              className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-navy-950 hover:text-gold-700"
            >
              {t("common.viewAllCourses")}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </LocaleLink>
          </div>

          <div className="rounded-[2rem] border border-navy-900/10 bg-card p-6 shadow-warm sm:p-9">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="font-display text-2xl font-semibold text-navy-950 sm:text-3xl">
                  {t("admission.form.title")}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-charcoal/65">
                  {t("admission.form.subtitle")}
                </p>
              </div>
              <CheckCircle2
                className="hidden h-9 w-9 shrink-0 text-gold-500 sm:block"
                aria-hidden="true"
              />
            </div>
            <div className="mt-7">
              <InquiryForm defaultCourse={defaultCourse} />
            </div>
          </div>
        </div>
      </Section>

      <Section className="border-y border-navy-900/10 bg-paper">
        <SectionHeading
          eyebrow={t("fees.eyebrow")}
          title={t("fees.title")}
          subtitle={t("fees.subtitle")}
        />
        <div className="mt-10">
          <FeesTable />
        </div>
        <p className="mt-4 text-xs leading-relaxed text-charcoal/60">{t("fees.note")}</p>
      </Section>
    </>
  );
}
