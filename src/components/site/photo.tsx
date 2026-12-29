import Image from "next/image";
import { Camera } from "lucide-react";

/**
 * Renders a real photograph when one has been supplied in the photo manifest.
 * Until then it renders a designed ORYX placeholder that keeps the layout
 * intact and never uses stock imagery.
 */
export function Photo({
  src,
  alt,
  label,
  priority = false,
  sizes = "100vw",
  imageClassName = "",
  className = "",
}: {
  src?: string | null;
  alt: string;
  /** Localized caption shown on the placeholder, e.g. "Real photo coming soon". */
  label?: string;
  priority?: boolean;
  sizes?: string;
  imageClassName?: string;
  className?: string;
}) {
  if (src) {
    return (
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        sizes={sizes}
        className={`object-cover ${imageClassName} ${className}`}
      />
    );
  }

  return (
    <div
      role="img"
      aria-label={alt}
      className={`relative flex h-full w-full flex-col justify-between overflow-hidden bg-[radial-gradient(circle_at_18%_12%,rgba(194,106,53,0.55),transparent_48%),radial-gradient(circle_at_85%_90%,rgba(62,140,125,0.4),transparent_45%),linear-gradient(150deg,#1a4a44_0%,#143a36_45%,#0d2a27_100%)] p-5 text-white sm:p-6 ${className}`}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-40 [background-image:radial-gradient(rgba(255,255,255,0.22)_0.7px,transparent_0.7px)] [background-size:12px_12px]"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-4 rounded-[1.35rem] border border-gold-200/25"
      />
      <div className="relative flex items-center justify-between gap-3">
        <span className="inline-flex items-center gap-2 font-display text-sm font-semibold tracking-[0.22em] text-gold-200">
          <span
            aria-hidden="true"
            className="inline-block h-1.5 w-1.5 rotate-45 bg-gold-300"
          />
          ORYX
        </span>
        <span className="hidden text-[10px] font-semibold uppercase tracking-[0.18em] text-white/45 sm:block">
          Yangon · Myanmar
        </span>
      </div>

      <div className="relative flex flex-col items-start gap-2.5">
        <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gold-500 text-white shadow-[0_10px_24px_-12px_rgba(0,0,0,0.6)]">
          <Camera className="h-4 w-4" aria-hidden="true" />
        </span>
        {label ? (
          <span className="max-w-[16rem] text-[11px] font-semibold uppercase tracking-[0.14em] text-white/75">
            {label}
          </span>
        ) : null}
        <span className="block h-px w-12 bg-gold-300/70" aria-hidden="true" />
      </div>
    </div>
  );
}
