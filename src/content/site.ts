import type { LocalizedText } from "@/lib/i18n/config";

export const site = {
  name: "ORYX Hospitality & Cruise Ship Training Center",
  shortName: "ORYX",
  established: null as string | null,
  /**
   * Official figures only. Leave `studentsTrained` as null until ORYX confirms
   * the number — the site then shows a clearly marked pending value instead of
   * inventing a statistic.
   */
  studentsTrained: 300 as number | null,
  /** Display "300+" because the centre reports more than 300 graduates. */
  studentsTrainedIsMinimum: true,
  campuses: 1,
  trainingAreas: 4,
  phones: ["09 777 379 000", "09 777 118 720"],
  viber: "+959 421 139 022",
  whatsapp: "+959 421 139 022",
  address: {
    en: "Asia Plaza Campus, Asia Plaza, Kyauktada Township, Yangon, Myanmar.",
    my: "အာရှပလာဇာ ကျောင်းဝင်း၊ အာရှပလာဇာ၊ ကျောက်တံတားမြို့နယ်၊ ရန်ကုန်၊ မြန်မာ။",
  } satisfies LocalizedText,
  mapQuery: "Asia Plaza, Kyauktada Township, Yangon, Myanmar",
  mapUrl:
    "https://www.google.com/maps/search/?api=1&query=Asia+Plaza%2C+Kyauktada+Township%2C+Yangon%2C+Myanmar",
  mapEmbedUrl:
    "https://www.google.com/maps?q=Asia+Plaza%2C+Kyauktada+Township%2C+Yangon%2C+Myanmar&output=embed",
  nav: [
    { href: "/", key: "nav.home" },
    { href: "/about", key: "nav.about" },
    { href: "/courses", key: "nav.courses" },
    { href: "/instructors", key: "nav.instructors" },
    { href: "/campus", key: "nav.campus" },
    { href: "/student-stories", key: "nav.stories" },
    { href: "/news", key: "nav.news" },
    { href: "/contact", key: "nav.contact" },
  ],
} as const;

export function telHref(phone: string) {
  return `tel:${phone.replace(/[^\d+]/g, "")}`;
}

export function whatsappHref(message?: string) {
  const number = site.whatsapp.replace(/[^\d]/g, "");
  return message
    ? `https://wa.me/${number}?text=${encodeURIComponent(message)}`
    : `https://wa.me/${number}`;
}

export function viberHref() {
  return `viber://chat?number=${encodeURIComponent(site.viber)}`;
}

export const illustrativeImages = {
  hero: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1600&q=80",
  intro:
    "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1200&q=80",
  about:
    "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1400&q=80",
  classroom:
    "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=1400&q=80",
  cta: "https://images.unsplash.com/photo-1548574505-5e239809ee19?auto=format&fit=crop&w=1600&q=80",
} as const;
