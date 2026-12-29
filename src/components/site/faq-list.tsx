"use client";

import { Plus } from "lucide-react";

/** Accessible FAQ accordion used on the homepage and course pages. */
export function FaqList({
  items,
}: {
  items: { question: string; answer: string }[];
}) {
  return (
    <div className="space-y-3">
      {items.map((item) => (
        <details
          key={item.question}
          className="group rounded-2xl border border-navy-900/10 bg-card px-5 py-4 transition-colors open:border-gold-300 open:bg-gold-50/60"
        >
          <summary className="flex cursor-pointer list-none items-start justify-between gap-6 text-left text-base font-bold leading-snug text-navy-950 [&::-webkit-details-marker]:hidden">
            {item.question}
            <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gold-100 text-gold-700 transition-transform duration-200 group-open:rotate-45 group-open:bg-gold-600 group-open:text-white">
              <Plus className="h-4 w-4" aria-hidden="true" />
            </span>
          </summary>
          <p className="mt-3 max-w-3xl pr-10 text-sm leading-relaxed text-charcoal/70">
            {item.answer}
          </p>
        </details>
      ))}
    </div>
  );
}
