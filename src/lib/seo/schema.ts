import type { Locale } from "@/lib/i18n/config";
import { getPicker, getTranslator } from "@/lib/i18n/server";
import type { Course } from "@/content/courses";
import { instructors } from "@/content/instructors";
import { confirmedCampuses, site, toE164 } from "@/content/site";
import { absoluteUrl, SITE_LOGO, SITE_NAME, SITE_SHORT_NAME, SITE_URL } from "./config";

const ORGANIZATION_ID = `${SITE_URL}/#organization`;
const WEBSITE_ID = `${SITE_URL}/#website`;

const ORG_DESCRIPTION: Record<Locale, string> = {
  en: "ORYX Hospitality & Cruise Ship Training Center provides practical, career-focused hospitality and cruise ship training in Yangon, Myanmar. Courses include housekeeping, food & beverage service, front office, kitchen production and cruise ship preparation.",
  my: "ORYX ဟိုတယ်နှင့် ခရုဇ်သင်္ဘော သင်တန်းကျောင်းသည် ရန်ကုန်မြို့တွင် ဟိုတယ်လုပ်ငန်းနှင့် ခရုဇ်သင်္ဘောဆိုင်ရာ လက်တွေ့ အသက်မွေးဝမ်းကျောင်း သင်တန်းများကို သင်ကြားပေးပါသည်။ အခန်းထိန်းသိမ်းမှု၊ အစားအသောက်နှင့် ဝန်ဆောင်မှု၊ ဧည့်ကြိုဌာန၊ ချက်ပြုတ်မှုနှင့် ခရုဇ်သင်္ဘော ပြင်ဆင်မှု သင်တန်းများ ပါဝင်ပါသည်။",
};

function languageCode(locale: Locale) {
  return locale === "en" ? "en" : "my";
}

function fillTemplate(template: string, values: Record<string, string>) {
  return template.replace(/\{(\w+)\}/g, (match, key: string) =>
    values[key] ?? match
  );
}

export function graphSchema(...nodes: Record<string, unknown>[]) {
  return {
    "@context": "https://schema.org",
    "@graph": nodes,
  };
}

export function organizationSchema(locale: Locale) {
  return {
    "@type": "EducationalOrganization",
    "@id": ORGANIZATION_ID,
    name: site.name,
    alternateName: site.shortName,
    url: absoluteUrl(locale, "/"),
    logo: {
      "@type": "ImageObject",
      url: `${SITE_URL}${SITE_LOGO}`,
    },
    description: ORG_DESCRIPTION[locale],
    telephone: site.phones.map(toE164),
    ...(site.email ? { email: site.email } : {}),
    address: confirmedCampuses.map((campus) => ({
      "@type": "PostalAddress",
      streetAddress: campus.id === "asia-plaza" ? "Asia Plaza" : campus.address.en,
      addressLocality: campus.id === "asia-plaza" ? "Kyauktada Township" : "Yangon",
      addressRegion: "Yangon",
      addressCountry: "MM",
    })),
    areaServed: {
      "@type": "Country",
      name: locale === "en" ? "Myanmar" : "မြန်မာ",
    },
    knowsLanguage: ["en", "my"],
    sameAs: site.sameAs,
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: toE164(site.phones[0]),
        contactType: "admissions",
        areaServed: "MM",
        availableLanguage: ["English", "Burmese"],
      },
    ],
  };
}

export function websiteSchema(locale: Locale) {
  return {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    name: SITE_NAME,
    alternateName: SITE_SHORT_NAME,
    url: absoluteUrl(locale, "/"),
    inLanguage: languageCode(locale),
    publisher: { "@id": ORGANIZATION_ID },
  };
}

export function webPageSchema({
  locale,
  path,
  type = "WebPage",
  name,
  description,
}: {
  locale: Locale;
  path: string;
  type?: "WebPage" | "AboutPage" | "ContactPage" | "CollectionPage" | "FAQPage";
  name: string;
  description: string;
}) {
  const url = absoluteUrl(locale, path);
  return {
    "@type": type,
    "@id": `${url}#webpage`,
    url,
    name,
    description,
    inLanguage: languageCode(locale),
    isPartOf: { "@id": WEBSITE_ID },
    about: { "@id": ORGANIZATION_ID },
    publisher: { "@id": ORGANIZATION_ID },
  };
}

export function breadcrumbSchema(
  locale: Locale,
  trail: { name: string; path: string }[]
) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: trail.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(locale, item.path),
    })),
  };
}

export function itemListSchema(
  locale: Locale,
  items: { name: string; path: string }[]
) {
  return {
    "@type": "ItemList",
    numberOfItems: items.length,
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      url: absoluteUrl(locale, item.path),
    })),
  };
}

export function faqPageSchema(faqs: { question: string; answer: string }[]) {
  return {
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function homeFaqs(locale: Locale) {
  const t = getTranslator(locale);
  return (["fees", "hours", "where", "start", "apply"] as const).map((key) => ({
    question: t(`home.faq.${key}.q`),
    answer: t(`home.faq.${key}.a`),
  }));
}

export function courseFaqs(course: Course, locale: Locale) {
  const t = getTranslator(locale);
  const pick = getPicker(locale);
  const values = {
    course: pick(course.title),
    duration: pick(course.duration),
    schedule: pick(course.schedule),
    time: pick(course.time),
    fee: pick(course.fee),
    requirements: course.requirements.map((item) => pick(item)).join(" "),
  };
  return (["duration", "fee", "schedule", "start", "requirements"] as const).map(
    (key) => ({
      question: fillTemplate(t(`course.faq.${key}Q`), values),
      answer: fillTemplate(t(`course.faq.${key}A`), values),
    })
  );
}

export function courseSchema(course: Course, locale: Locale) {
  const pick = getPicker(locale);
  const url = absoluteUrl(locale, `/courses/${course.slug}`);
  return {
    "@type": "Course",
    "@id": `${url}#course`,
    name: pick(course.title),
    description: pick(course.description),
    url,
    inLanguage: languageCode(locale),
    courseCode: course.slug,
    provider: { "@id": ORGANIZATION_ID },
    teaches: course.objectives.map((item) => pick(item)),
    coursePrerequisites: course.requirements.map((item) => pick(item)),
    syllabusSections: course.curriculum.map((module) => ({
      "@type": "Syllabus",
      name: pick(module.title),
      description: module.topics.map((topic) => pick(topic)).join("; "),
    })),
    hasCourseInstance: [
      {
        "@type": "CourseInstance",
        courseMode: ["Onsite", "Online"],
        courseSchedule: {
          "@type": "Schedule",
          byDay: pick(course.schedule),
          repeatFrequency: "Weekly",
        },
      },
    ],
    ...(course.feeAmount > 0
      ? {
          offers: {
            "@type": "Offer",
            category: "Tuition",
            price: course.feeAmount,
            priceCurrency: "MMK",
            ...(course.upcoming ? {} : { availability: "https://schema.org/InStock" }),
            url: absoluteUrl(locale, `/admission?course=${course.slug}`),
            seller: { "@id": ORGANIZATION_ID },
          },
        }
      : {}),
  };
}

export function instructorSchema(locale: Locale) {
  const pick = getPicker(locale);
  return instructors.map((instructor) => ({
    "@type": "Person",
    name: instructor.name,
    ...(instructor.role ? { jobTitle: pick(instructor.role) } : {}),
    description: instructor.credentials.join("; "),
    image: `${SITE_URL}${instructor.photo}`,
    worksFor: { "@id": ORGANIZATION_ID },
  }));
}
