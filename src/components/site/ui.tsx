import Link from "next/link";
import type { ReactNode } from "react";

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
    <section id={id} className={`py-16 sm:py-20 lg:py-24 ${className}`}>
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
            light ? "!text-gold-300" : ""
          }`}
        >
          {eyebrow}
        </p>
      ) : null}
      <h2
        className={`mt-4 font-display text-3xl leading-tight tracking-tight sm:text-4xl ${
          light ? "text-white" : "text-navy-900"
        }`}
      >
        {title}
      </h2>
      {subtitle ? (
        <p
          className={`mt-4 text-base leading-relaxed ${
            light ? "text-white/70" : "text-charcoal/70"
          }`}
        >
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}

export function PageHero({
  eyebrow,
  title,
  subtitle,
  children,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
  children?: ReactNode;
}) {
  return (
    <header className="bg-navy-grid relative overflow-hidden border-b border-gold-500/20">
      <div className="absolute inset-y-0 right-0 hidden w-1/3 bg-gradient-to-l from-gold-500/10 to-transparent lg:block" />
      <div className="container-site relative py-16 sm:py-20 lg:py-24">
        <p className="eyebrow !text-gold-300">{eyebrow}</p>
        <h1 className="mt-5 max-w-3xl font-display text-4xl leading-tight text-white sm:text-5xl">
          {title}
        </h1>
        {subtitle ? (
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/70 sm:text-lg">
            {subtitle}
          </p>
        ) : null}
        {children ? <div className="mt-8">{children}</div> : null}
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
    <section className="relative overflow-hidden bg-navy-900 py-16 sm:py-20">
      <div className="absolute inset-0 opacity-20 [background-image:radial-gradient(circle_at_top_right,rgba(184,147,79,0.5),transparent_55%)]" />
      <div className="container-site relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
        <div className="max-w-2xl">
          <p className="eyebrow !text-gold-300">{eyebrow}</p>
          <h2 className="mt-4 font-display text-3xl leading-tight text-white sm:text-4xl">
            {title}
          </h2>
          <p className="mt-4 text-white/70">{body}</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Link href={primaryHref} className="btn btn-gold">
            {primaryLabel}
          </Link>
          {secondaryLabel && secondaryHref ? (
            <Link href={secondaryHref} className="btn btn-outline-light">
              {secondaryLabel}
            </Link>
          ) : null}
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
    gold: "border-gold-300 bg-gold-50 text-navy-900",
    navy: "border-navy-200 bg-navy-50 text-navy-900",
    muted: "border-black/10 bg-white text-charcoal/75",
  } as const;

  return (
    <div className={`rounded-sm border-l-4 p-5 text-sm leading-relaxed ${tones[tone]}`}>
      {title ? (
        <p className="mb-1.5 text-xs font-bold uppercase tracking-[0.14em] text-gold-700">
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
        className={`font-display text-2xl ${
          light ? "text-gold-300" : "text-navy-900"
        }`}
      >
        {value}
      </p>
      <p
        className={`mt-1 text-xs font-semibold uppercase tracking-[0.14em] ${
          light ? "text-white/60" : "text-charcoal/50"
        }`}
      >
        {label}
      </p>
      {hint ? (
        <p
          className={`mt-1 text-[10px] leading-snug ${
            light ? "text-white/40" : "text-charcoal/40"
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
        className={`mt-1 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full ${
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
