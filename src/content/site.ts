import type { LocalizedText } from "@/lib/i18n/config";

export type Campus = {
  id: string;
  name: LocalizedText;
  address: LocalizedText;
  /** Google Maps search query — only set when the address is confirmed. */
  mapQuery: string | null;
  mapUrl: string | null;
  mapEmbedUrl: string | null;
  addressConfirmed: boolean;
};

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
  campuses: 2,
  trainingAreas: 4,
  phones: ["09 777 379 000", "09 777 118 720"],
  viber: "+959 421 139 022",
  whatsapp: "+959 421 139 022",
  /** Email is pending a decision from the client — keep null until supplied. */
  email: null as string | null,
  /** Official social profiles / directories for schema.org `sameAs`. */
  sameAs: [] as string[],
  address: {
    en: "Asia Plaza Campus, Asia Plaza, Kyauktada Township, Yangon, Myanmar.",
    my: "အာရှပလာဇာ ကျောင်းဝင်း၊ အာရှပလာဇာ၊ ကျောက်တံတားမြို့နယ်၊ ရန်ကုန်၊ မြန်မာ။",
  } satisfies LocalizedText,
  hours: {
    en: "Open daily — no weekly closing day",
    my: "နေ့စဉ် ဖွင့်လှစ်သည် — ရုံးပိတ်ရက် မရှိပါ",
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

/**
 * Confirmed fee tiers. The four core subjects (Housekeeping, F&B, Front
 * Office, Kitchen) are 300,000 MMK on campus or in online group classes and
 * 500,000 MMK for online one-to-one classes. Supervision training is 500,000
 * MMK. Update the labels/prices in the dictionary when these change.
 */
export const feeTiers = [
  { id: "standard", price: 300000, currency: "MMK", keyPrefix: "fees.tier1" },
  { id: "one-to-one", price: 500000, currency: "MMK", keyPrefix: "fees.tier2" },
  { id: "supervision", price: 500000, currency: "MMK", keyPrefix: "fees.tier3" },
] as const;

/** Two campuses: the first is confirmed (Asia Plaza); the second address is pending. */
export const campuses: Campus[] = [
  {
    id: "asia-plaza",
    name: {
      en: "Asia Plaza Campus",
      my: "အာရှပလာဇာ ကျောင်းဝင်း",
    },
    address: site.address,
    mapQuery: site.mapQuery,
    mapUrl: site.mapUrl,
    mapEmbedUrl: site.mapEmbedUrl,
    addressConfirmed: true,
  },
  {
    id: "38th-campus",
    name: {
      en: "38th Street Campus",
      my: "၃၈ လမ်း ကျောင်းဝင်း",
    },
    address: {
      en: "No (216), First floor, 38th Street, Between Bo Gyoke Road & Anawyahtar Road, Kyauktada Tsp,Yangon",
      my: "အမှတ် (၂၁၆)၊ ပထမထပ်၊ ၃၈လမ်း၊ ဗိုလ်ချုပ်လမ်းနှင့် အနော်ရထာလမ်းကြား၊ ကျောက်တံတားမြို့နယ်၊ ရန်ကုန်မြို့",
    },
    mapQuery: null,
    mapUrl: null,
    mapEmbedUrl: null,
    addressConfirmed: false,
  },
];

export const confirmedCampuses = campuses.filter((campus) => campus.addressConfirmed);

export function telHref(phone: string) {
  return `tel:${phone.replace(/[^\d+]/g, "")}`;
}

/** Convert a local Myanmar number (09...) into E.164 (+959...) for schema.org. */
export function toE164(phone: string) {
  const digits = phone.replace(/[^\d]/g, "");
  if (digits.startsWith("0")) return `+95${digits.slice(1)}`;
  if (digits.startsWith("95")) return `+${digits}`;
  return `+${digits}`;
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
