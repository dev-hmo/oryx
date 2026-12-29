import { ChevronRight } from "lucide-react";
import type { ReactNode } from "react";
import { LocaleLink } from "./locale-link";

/* ─────────────────────────────────────────────────────────────────────────────
   Small presentational primitives shared by the public pages.
   They deliberately receive plain strings so that content stays in the
   language layer and these components stay simple.
   ───────────────────────────────────────────────────────────────────────────── */

export function Section({
  children,
  className = "",
  id,
}: {
  children: ReactNode;
  className?: string;
  id?: string;
}) {
  return (
    <section id={id} className={`py-16 sm:py-20 lg:py-28 ${className}`}>
      <div className="container-site">{children}</div>
    </section>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "left",
  light = false,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  light?: boolean;
}) {
  return (
    <div
      className={
        align === "center"
          ? "mx-auto max-w-2xl text-center"
          : "max-w-2xl text-left"
      }
    >
      {eyebrow ? (
        <p
          className={`eyebrow ${align === "center" ? "justify-center" : ""} ${
            light ? "eyebrow-light" : ""
          }`}
        >
          {eyebrow}
        </p>
      ) : null}
      <h2
        className={`mt-4 max-w-2xl heading-balance font-display text-[1.7rem] font-semibold leading-[1.12] tracking-tight sm:text-[2.05rem] lg:text-[2.4rem] ${
          light ? "text-ivory" : "text-navy-950"
        }`}
      >
        {title}
      </h2>
      {subtitle ? (
        <p
          className={`mt-5 text-base leading-relaxed ${
            light ? "text-ivory/70" : "text-charcoal/70"
          }`}
        >
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}

export function Breadcrumbs({
  items,
  light = false,
}: {
  items: { name: string; href?: string }[];
  light?: boolean;
}) {
  return (
    <nav aria-label="Breadcrumb">
      <ol
        className={`flex flex-wrap items-center gap-1.5 text-xs ${
          light ? "text-white/60" : "text-charcoal/55"
        }`}
      >
        {items.map((item, index) => (
          <li key={`${item.name}-${index}`} className="flex items-center gap-1.5">
            {index > 0 ? (
              <ChevronRight className="h-3 w-3 opacity-60" aria-hidden="true" />
            ) : null}
            {item.href ? (
              <LocaleLink
                href={item.href}
                className={
                  light ? "hover:text-white" : "hover:text-gold-700"
                }
              >
                {item.name}
              </LocaleLink>
            ) : (
              <span
                aria-current="page"
                className={light ? "text-white/85" : "font-semibold text-navy-950"}
              >
                {item.name}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

/**
 * Light editorial masthead used by all inner pages. Home has its own dark hero.
 */
export function PageHero({
  eyebrow,
  title,
  subtitle,
  breadcrumbs,
  children,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
  breadcrumbs?: { name: string; href?: string }[];
  children?: ReactNode;
}) {
  return (
    <header className="bg-paper relative overflow-hidden border-b border-navy-900/10">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 -top-24 h-80 w-80 rounded-full border border-gold-500/20 bg-gold-100/40"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-16 top-16 hidden h-40 w-40 rotate-45 rounded-[2rem] border border-gold-500/25 lg:block"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-10 right-4 hidden select-none font-display text-[13rem] font-semibold leading-none tracking-tight text-navy-950/[0.05] lg:block"
      >
        ORYX
      </span>

      <div className="container-site relative py-12 sm:py-16 lg:py-20">
        {breadcrumbs ? (
          <div className="mb-7">
            <Breadcrumbs items={breadcrumbs} />
          </div>
        ) : null}

        <div className="grid gap-7 lg:grid-cols-[1.3fr_0.7fr] lg:items-end lg:gap-12">
          <div>
            <p className="eyebrow">{eyebrow}</p>
            <h1 className="mt-5 max-w-4xl heading-balance font-display text-[2rem] font-semibold leading-[1.08] tracking-tight text-navy-950 sm:text-[2.45rem] lg:text-[3rem]">
              {title}
            </h1>
            <span
              aria-hidden="true"
              className="mt-7 block h-1.5 w-16 rounded-full bg-gold-500"
            />
          </div>
          {(subtitle || children) && (
            <div className="lg:border-l lg:border-navy-900/10 lg:pl-8">
              {subtitle ? (
                <p className="max-w-xl text-base leading-relaxed text-charcoal/70 lg:text-lg">
                  {subtitle}
                </p>
              ) : null}
              {children ? <div className="mt-6">{children}</div> : null}
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

export function GoldRule({ className = "" }: { className?: string }) {
  return <span className={`gold-rule block ${className}`} aria-hidden="true" />;
}

export function CtaBand({
  eyebrow,
  title,
  body,
  primaryLabel,
  primaryHref,
  secondaryLabel,
  secondaryHref,
}: {
  eyebrow: string;
  title: string;
  body: string;
  primaryLabel: string;
  primaryHref: string;
  secondaryLabel?: string;
  secondaryHref?: string;
}) {
  return (
    <section className="py-16 sm:py-20 lg:py-24">
      <div className="container-site">
        <div className="relative overflow-hidden rounded-[2rem] bg-gold-600 px-6 py-12 text-white shadow-warm sm:px-12 lg:px-16 lg:py-16">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 -top-24 h-72 w-72 rounded-full border-[28px] border-white/10"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-28 left-1/3 h-64 w-64 rounded-full bg-navy-950/20 blur-2xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-12 bottom-8 hidden h-24 w-24 rotate-12 rounded-[1.75rem] border border-white/25 lg:block"
          />

          <div className="relative grid gap-9 lg:grid-cols-[1.2fr_auto] lg:items-center">
            <div className="max-w-2xl">
              <p className="eyebrow eyebrow-light !text-white/80">{eyebrow}</p>
              <h2 className="mt-5 font-display text-[1.9rem] font-semibold leading-[1.12] tracking-tight sm:text-[2.2rem] lg:text-[2.5rem]">
                {title}
              </h2>
              <p className="mt-4 max-w-xl leading-relaxed text-white/80">
                {body}
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
              <LocaleLink
                href={primaryHref}
                className="btn bg-ivory text-navy-950 hover:bg-white"
              >
                {primaryLabel}
              </LocaleLink>
              {secondaryLabel && secondaryHref ? (
                <LocaleLink href={secondaryHref} className="btn btn-outline-light">
                  {secondaryLabel}
                </LocaleLink>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Notice({
  title,
  children,
  tone = "gold",
}: {
  title?: string;
  children: ReactNode;
  tone?: "gold" | "navy" | "muted";
}) {
  const tones = {
    gold: "border-gold-300/70 bg-gold-50 text-navy-950",
    navy: "border-navy-200 bg-navy-50 text-navy-950",
    muted: "border-navy-900/10 bg-card text-charcoal/75",
  } as const;

  return (
    <div
      className={`rounded-2xl border p-5 text-sm leading-relaxed ${tones[tone]}`}
    >
      {title ? (
        <p className="mb-2 flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.14em] text-gold-700">
          <span
            aria-hidden="true"
            className="inline-block h-1.5 w-1.5 rotate-45 rounded-[1px] bg-gold-500"
          />
          {title}
        </p>
      ) : null}
      <div className="[&_a]:underline [&_a]:underline-offset-2">{children}</div>
    </div>
  );
}

export function Stat({
  value,
  label,
  hint,
  light = false,
}: {
  value: string;
  label: string;
  hint?: string;
  light?: boolean;
}) {
  return (
    <div>
      <p
        className={`font-display text-4xl font-semibold leading-none tracking-tight sm:text-[2.6rem] ${
          light ? "text-gold-300" : "text-gold-600"
        }`}
      >
        {value}
      </p>
      <p
        className={`mt-2 text-[11px] font-bold uppercase tracking-[0.14em] ${
          light ? "text-white/70" : "text-navy-900/75"
        }`}
      >
        {label}
      </p>
      {hint ? (
        <p
          className={`mt-1 text-[11px] leading-snug ${
            light ? "text-white/55" : "text-charcoal/55"
          }`}
        >
          {hint}
        </p>
      ) : null}
    </div>
  );
}

export function CheckItem({
  children,
  light = false,
}: {
  children: ReactNode;
  light?: boolean;
}) {
  return (
    <li className="flex items-start gap-3">
      <span
        aria-hidden="true"
        className={`mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-lg ${
          light ? "bg-gold-400/20 text-gold-300" : "bg-gold-100 text-gold-700"
        }`}
      >
        <svg viewBox="0 0 12 12" className="h-2.5 w-2.5" fill="none">
          <path
            d="M2 6.2 4.6 8.8 10 3.4"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      <span
        className={`text-sm leading-relaxed ${
          light ? "text-white/75" : "text-charcoal/75"
        }`}
      >
        {children}
      </span>
    </li>
  );
}
