"use client";

import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import { Quote, Send, Star } from "lucide-react";
import type { Testimonial } from "@/lib/api";
import { useI18n } from "@/lib/i18n/provider";

export function TestimonialSection() {
  const { t } = useI18n();
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState({ name: "", title: "", quote: "", website: "" });

  useEffect(() => {
    fetch("/api/testimonials/public")
      .then((response) => response.json())
      .then((data: Testimonial[]) => setTestimonials(data))
      .catch(() => undefined);
  }, []);

  useEffect(() => {
    if (testimonials.length < 2) return;
    const timer = window.setInterval(() => setActive((current) => (current + 1) % testimonials.length), 6000);
    return () => window.clearInterval(timer);
  }, [testimonials.length]);

  async function submitReview(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    const response = await fetch("/api/testimonials/submit", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(form),
    });
    const data = await response.json();
    if (!response.ok) {
      setError(data.error ?? t("stories.review.error"));
      return;
    }
    setSubmitted(true);
    setForm({ name: "", title: "", quote: "", website: "" });
  }

  return (
    <div className="mt-16 border-t border-navy-900/10 pt-16">
      <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
        <div>
          <p className="eyebrow">{t("stories.review.eyebrow")}</p>
          <h2 className="mt-4 font-display text-3xl font-semibold text-navy-950">{t("stories.review.title")}</h2>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-charcoal/70">{t("stories.review.subtitle")}</p>
        </div>
        <button type="button" className="btn btn-navy" onClick={() => { setOpen(true); setSubmitted(false); }}>
          <Send className="h-4 w-4" aria-hidden="true" />
          {t("stories.review.button")}
        </button>
      </div>

      {testimonials.length > 0 ? (
        <div className="mt-8 overflow-hidden rounded-[2rem] bg-navy-950 p-8 text-ivory shadow-warm sm:p-12">
          <div className="transition-all duration-500 motion-safe:animate-[fade-in_500ms_ease-out]" key={testimonials[active]?.id}>
            <Quote className="h-10 w-10 text-gold-300/70" aria-hidden="true" />
            <blockquote className="mt-5 max-w-3xl font-display text-2xl leading-relaxed sm:text-3xl">“{testimonials[active]?.quote}”</blockquote>
            <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="font-bold">{testimonials[active]?.name}</p>
                <p className="mt-1 text-sm text-ivory/60">{testimonials[active]?.title}</p>
              </div>
              <div className="flex gap-1 text-gold-300" aria-label="5 stars">
                {Array.from({ length: 5 }).map((_, index) => <Star key={index} className="h-4 w-4 fill-current" aria-hidden="true" />)}
              </div>
            </div>
          </div>
          {testimonials.length > 1 ? (
            <div className="mt-8 flex gap-2" aria-label={t("stories.review.navigationLabel")}>
              {testimonials.map((testimonial, index) => (
                <button key={testimonial.id} type="button" onClick={() => setActive(index)} aria-label={`${t("stories.review.goTo")} ${index + 1}`} className={`h-2 rounded-full transition-all ${index === active ? "w-8 bg-gold-300" : "w-2 bg-ivory/30"}`} />
              ))}
            </div>
          ) : null}
        </div>
      ) : null}

      {open ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-navy-950/70 p-4 backdrop-blur-sm" role="dialog" aria-modal="true" aria-labelledby="review-dialog-title">
          <div className="w-full max-w-lg rounded-3xl bg-card p-6 shadow-warm sm:p-8">
            <div className="flex items-start justify-between gap-4">
              <div><h3 id="review-dialog-title" className="font-display text-2xl font-semibold text-navy-950">{t("stories.review.formTitle")}</h3><p className="mt-2 text-sm text-charcoal/65">{t("stories.review.formNote")}</p></div>
              <button type="button" onClick={() => setOpen(false)} className="text-2xl text-charcoal/50" aria-label="Close">×</button>
            </div>
            {submitted ? <p className="mt-8 rounded-2xl bg-gold-50 p-5 text-sm font-semibold text-navy-950">{t("stories.review.success")}</p> : (
              <form className="mt-6 space-y-4" onSubmit={submitReview}>
                <input className="absolute -left-[9999px]" tabIndex={-1} autoComplete="off" value={form.website} onChange={(event) => setForm({ ...form, website: event.target.value })} aria-hidden="true" />
                <input required maxLength={80} className="input-lux" placeholder={t("stories.review.namePlaceholder")} value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} />
                <input required maxLength={100} className="input-lux" placeholder={t("stories.review.titlePlaceholder")} value={form.title} onChange={(event) => setForm({ ...form, title: event.target.value })} />
                <textarea required minLength={10} maxLength={500} className="input-lux min-h-32 resize-y" placeholder={t("stories.review.quotePlaceholder")} value={form.quote} onChange={(event) => setForm({ ...form, quote: event.target.value })} />
                {error ? <p className="text-sm text-red-600">{error}</p> : null}
                <button type="submit" className="btn btn-navy w-full">{t("stories.review.submit")}</button>
              </form>
            )}
          </div>
        </div>
      ) : null}
    </div>
  );
}
