"use client";

import { useI18n } from "@/lib/i18n/provider";
import { feeTiers } from "@/content/site";

/** Confirmed fee tiers shared by the homepage, courses page and admissions. */
export function FeesTable({ compact = false }: { compact?: boolean }) {
  const { t } = useI18n();

  return (
    <div className="overflow-hidden rounded-[1.75rem] border border-navy-900/10 bg-card shadow-warm">
      {feeTiers.map((tier, index) => (
        <div
          key={tier.id}
          className="grid gap-3 p-6 sm:grid-cols-[auto_1fr_auto] sm:items-center sm:gap-8 sm:p-8 [&+&]:border-t [&+&]:border-navy-900/10"
        >
          <span className="font-display text-2xl font-semibold leading-none text-gold-400">
            {String(index + 1).padStart(2, "0")}
          </span>
          <div>
            <p className="font-display text-xl font-semibold leading-snug text-navy-950">
              {t(`${tier.keyPrefix}.label` as never)}
            </p>
            {!compact ? (
              <p className="mt-1.5 max-w-xl text-sm leading-relaxed text-charcoal/65">
                {t(`${tier.keyPrefix}.detail` as never)}
              </p>
            ) : null}
          </div>
          <p className="font-display text-3xl font-semibold leading-none tracking-tight text-gold-600 sm:text-right sm:text-4xl">
            {t(`${tier.keyPrefix}.price` as never)}
          </p>
        </div>
      ))}
    </div>
  );
}
