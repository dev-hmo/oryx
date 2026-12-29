"use client";

import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Photo } from "./photo";

export type HeroSlide = {
  src: string | null;
  alt: string;
  title: string;
  label?: string;
};

/**
 * Accessible photo carousel for the home hero.
 * - Auto-advances every 5.5s, pauses on hover / keyboard focus.
 * - Respects prefers-reduced-motion (no auto-advance).
 * - Arrow keys, prev/next buttons and dot indicators all work.
 */
export function HeroCarousel({
  slides,
  carouselLabel,
  prevLabel,
  nextLabel,
  goToLabel,
}: {
  slides: HeroSlide[];
  carouselLabel: string;
  prevLabel: string;
  nextLabel: string;
  goToLabel: string;
}) {
  const count = slides.length;
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || count < 2) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    const id = window.setInterval(() => {
      setIndex((current) => (current + 1) % count);
    }, 5500);
    return () => window.clearInterval(id);
  }, [paused, count]);

  if (count === 0) return null;

  const go = (step: number) =>
    setIndex((current) => (current + step + count) % count);

  return (
    <div
      className="relative mx-auto w-full max-w-md lg:max-w-none"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
          setPaused(false);
        }
      }}
    >
      <div className="relative rounded-[2rem] border border-navy-900/10 bg-white p-2.5 shadow-warm">
        <div
          role="region"
          aria-roledescription="carousel"
          aria-label={carouselLabel}
          tabIndex={0}
          onKeyDown={(event) => {
            if (event.key === "ArrowLeft") {
              event.preventDefault();
              go(-1);
            } else if (event.key === "ArrowRight") {
              event.preventDefault();
              go(1);
            }
          }}
          className="rounded-[1.6rem] outline-none focus-visible:ring-4 focus-visible:ring-navy-500/30"
        >
          <div className="relative aspect-[4/5] overflow-hidden rounded-[1.6rem] bg-navy-50">
            {slides.map((slide, slideIndex) => {
              const active = slideIndex === index;
              return (
                <div
                  key={`${slide.title}-${slideIndex}`}
                  role="group"
                  aria-roledescription="slide"
                  aria-label={`${slideIndex + 1} / ${count}`}
                  aria-hidden={!active}
                  className={`absolute inset-0 transition-opacity duration-700 ease-out ${
                    active
                      ? "pointer-events-auto opacity-100"
                      : "pointer-events-none opacity-0"
                  }`}
                >
                  <Photo
                    src={slide.src}
                    alt={slide.alt}
                    label={slide.label}
                    priority={slideIndex === 0}
                    sizes="(min-width: 1024px) 44vw, 100vw"
                  />
                </div>
              );
            })}
          </div>

          <div className="flex items-center justify-between gap-3 px-2 pb-1 pt-3.5 sm:px-3">
            <div className="min-w-0">
              <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-navy-600">
                {String(index + 1).padStart(2, "0")} /{" "}
                {String(count).padStart(2, "0")}
              </p>
              <p className="mt-0.5 truncate font-display text-base font-semibold text-navy-950">
                {slides[index].title}
              </p>
            </div>
            <div className="flex shrink-0 items-center gap-2">
              <button
                type="button"
                onClick={() => go(-1)}
                aria-label={prevLabel}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-navy-900/15 bg-white text-navy-800 transition-colors hover:border-navy-500 hover:bg-navy-50 hover:text-navy-700"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => go(1)}
                aria-label={nextLabel}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-navy-900/15 bg-white text-navy-800 transition-colors hover:border-navy-500 hover:bg-navy-50 hover:text-navy-700"
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="flex items-center gap-1.5 px-3 pb-2.5 pt-1">
            {slides.map((slide, slideIndex) => (
              <button
                key={slide.title}
                type="button"
                onClick={() => setIndex(slideIndex)}
                aria-label={`${goToLabel} ${slideIndex + 1}`}
                aria-current={slideIndex === index ? "true" : undefined}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  slideIndex === index
                    ? "w-7 bg-navy-700"
                    : "w-1.5 bg-navy-200 hover:bg-navy-400"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
