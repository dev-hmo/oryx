"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  BedDouble,
  Beef,
  Clock3,
  Ship,
  UtensilsCrossed,
} from "lucide-react";
import { useI18n } from "@/lib/i18n/provider";
import { illustrativeImages } from "@/content/site";
import { instructors } from "@/content/instructors";
import { CtaBand, Notice, PageHero, Section, SectionHeading } from "@/components/site/ui";

export function InstructorsView() {
  const { t, pick } = useI18n();

  const areas = [
    { icon: Beef, title: t("instructors.area1.title"), body: t("instructors.area1.body") },
    { icon: UtensilsCrossed, title: t("instructors.area2.title"), body: t("instructors.area2.body") },
    { icon: BedDouble, title: t("instructors.area3.title"), body: t("instructors.area3.body") },
    { icon: Ship, title: t("instructors.area4.title"), body: t("instructors.area4.body") },
  ];

  return (
    <>
      <PageHero
        eyebrow={t("instructors.hero.eyebrow")}
        title={t("instructors.hero.title")}
        subtitle={t("instructors.hero.subtitle")}
      />

      <Section>
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
          <div className="relative aspect-[4/3] overflow-hidden rounded-sm bg-navy-100">
            <Image
              src={illustrativeImages.classroom}
              alt={t("instructors.hero.title")}
              fill
              sizes="(min-width: 1024px) 38vw, 100vw"
              className="object-cover"
            />
          </div>
          <div>
            <div className="flex items-center gap-2 text-gold-700">
              <BadgeCheck className="h-5 w-5" aria-hidden="true" />
              <span className="text-xs font-bold uppercase tracking-[0.14em]">
                {t("common.verifiedNote")}
              </span>
            </div>
            <h2 className="mt-3 font-display text-2xl text-navy-900 sm:text-3xl">
              {t("instructors.notice.title")}
            </h2>
            <p className="mt-4 leading-relaxed text-charcoal/70">
              {t("instructors.notice.body")}
            </p>
            <Link
              href="/contact"
              className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-navy-900 transition-colors hover:text-gold-700"
            >
              {t("instructors.cta.button")}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </Section>

      <Section className="border-y border-navy-900/5 bg-ivory-dark/60">
        <SectionHeading
          eyebrow={t("instructors.profiles.eyebrow")}
          title={t("instructors.profiles.title")}
          subtitle={t("instructors.profiles.subtitle")}
        />

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {instructors.map((instructor) => (
            <article
              key={instructor.slug}
              className="flex flex-col overflow-hidden rounded-sm border border-navy-900/10 bg-white"
            >
              <div className="relative aspect-[4/5] overflow-hidden bg-navy-100">
                <Image
                  src={instructor.photo}
                  alt={instructor.name}
                  fill
                  sizes="(min-width: 1024px) 24vw, (min-width: 640px) 48vw, 100vw"
                  className="object-cover object-top"
                />
                {instructor.profileStatus === "pending" ? (
                  <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-sm bg-navy-950/85 px-2 py-1 text-[10px] font-bold uppercase tracking-[0.1em] text-gold-200">
                    <Clock3 className="h-3 w-3" aria-hidden="true" />
                    {t("instructors.profile.pendingBadge")}
                  </span>
                ) : null}
              </div>

              <div className="flex flex-1 flex-col p-5">
                <h3 className="font-display text-xl leading-snug text-navy-900">
                  {instructor.name}
                </h3>
                <p className="mt-1 text-[11px] font-bold uppercase tracking-[0.12em] text-gold-700">
                  {instructor.role
                    ? pick(instructor.role)
                    : t("instructors.profile.pendingRole")}
                </p>

                {instructor.credentials.length > 0 ? (
                  <ul className="mt-4 space-y-2 border-t border-navy-900/10 pt-4">
                    {instructor.credentials.map((credential) => (
                      <li
                        key={credential}
                        className="flex gap-2 text-xs leading-relaxed text-charcoal/70"
                      >
                        <BadgeCheck
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold-600"
                          aria-hidden="true"
                        />
                        {credential}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="mt-4 flex-1 border-t border-navy-900/10 pt-4 text-xs leading-relaxed text-charcoal/55">
                    {t("instructors.profile.pending")}
                  </p>
                )}
              </div>
            </article>
          ))}
        </div>

        <div className="mt-8">
          <Notice title={t("instructors.profile.noteTitle")}>
            {t("instructors.profile.note")}
          </Notice>
        </div>
      </Section>

      <Section>
        <SectionHeading
          eyebrow={t("instructors.hero.eyebrow")}
          title={t("instructors.areas.title")}
          subtitle={t("instructors.areas.subtitle")}
        />
        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          {areas.map((area) => (
            <article key={area.title} className="card-lux rounded-sm p-6">
              <area.icon className="h-6 w-6 text-gold-600" aria-hidden="true" />
              <h3 className="mt-4 font-display text-xl leading-snug text-navy-900">
                {area.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-charcoal/70">
                {area.body}
              </p>
            </article>
          ))}
        </div>
      </Section>

      <CtaBand
        eyebrow={t("home.faculty.eyebrow")}
        title={t("instructors.cta.title")}
        body={t("instructors.cta.body")}
        primaryLabel={t("instructors.cta.button")}
        primaryHref="/contact"
        secondaryLabel={t("common.applyNow")}
        secondaryHref="/admission"
      />
    </>
  );
}
