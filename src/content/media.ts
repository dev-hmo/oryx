import type { LocalizedText } from "@/lib/i18n/config";

/**
 * Central photo manifest.
 *
 * Real ORYX photographs are not in the repository yet. Until they arrive every
 * slot below has `src: null`, which renders a branded placeholder (see
 * `components/site/photo.tsx`). When a real photo is supplied:
 *
 *   1. Save it under `public/images/...` (WebP or JPG, ideally 1600px+ wide).
 *   2. Set `src` here to the public path, e.g. "/images/hero-classroom.webp".
 *   3. Update `alt` if the photo shows something different.
 *
 * No stock images are used anywhere on the site.
 */

export type PhotoSlot = {
  src: string | null;
  alt: LocalizedText;
};

export type SitePhotoKey =
  | "hero"
  | "homeIntro"
  | "aboutHero"
  | "campusMain"
  | "campusSecond"
  | "instructorsHero"
  | "coursesHero";

export const sitePhotos: Record<SitePhotoKey, PhotoSlot> = {
  hero: {
    src: "/images/hero.png",
    alt: {
      en: "ORYX students practising hospitality service in a training room",
      my: "သင်တန်းလေ့ကျင်းရေးတွင် ဟိုတယ်ဝန်ဆောင်မှုကို လက်တွေ့လေ့ကျင့်နေသော ORYX ကျောင်းသားများ",
    },
  },
  homeIntro: {
    src: "/images/home-intro.png",
    alt: {
      en: "ORYX trainers and students during a practical hospitality lesson",
      my: "လက်တွေ့ ဟိုတယ်ဝန်ဆောင်မှု သင်ခန်းစာတွင် ORYX ဆရာများနှင့် ကျောင်းသားများ",
    },
  },
  aboutHero: {
    src: "/images/aboutHero.png",
    alt: {
      en: "ORYX training centre in Yangon, Myanmar",
      my: "ရန်ကုန်မြို့ရှိ ORYX သင်တန်းကျောင်း",
    },
  },
  campusMain: {
    src: "/images/aboutHero.png",
    alt: {
      en: "Asia Plaza Campus of ORYX in Kyauktada Township, Yangon",
      my: "ရန်ကုန်မြို့ ကျောက်တံတားမြို့နယ်ရှိ ORYX အာရှပလာဇာ ကျောင်းဝင်း",
    },
  },
  campusSecond: {
    src: null,
    alt: {
      en: "ORYX second campus in Yangon (address to be announced)",
      my: "ရန်ကုန်ရှိ ORYX ဒုတိယကျောင်းဝင်း (လိပ်စာ မကြာမီ ကြေညာမည်)",
    },
  },
  instructorsHero: {
    src: "/images/instructorHero.png",
    alt: {
      en: "ORYX instructors during a practical demonstration",
      my: "လက်တွေ့ သရုပ်ပြမှုပြုနေသော ORYX ဆရာ၊ ဆရာမများ",
    },
  },
  coursesHero: {
    src: null,
    alt: {
      en: "Students in an ORYX hospitality training session",
      my: "ORYX ဟိုတယ်ဝန်ဆောင်မှု သင်တန်းတွင် ကျောင်းသားများ",
    },
  },
};

/** Course photos keyed by course slug. Example: coursePhotos["chef-food-production"] = { src: "/images/courses/chef.webp", alt: {...} }. */
export const coursePhotos: Record<string, PhotoSlot> = {
  "chef-food-production": {
    src: "/images/courses/chef-food-production.png",
    alt: {
      en: "Chef and food production training at ORYX",
      my: "ORYX တွင် ချက်ပြုတ်မှုနှင့် အစားအသောက်ထုတ်လုပ်မှု သင်တန်း",
    },
  },
  "housekeeping-operation": {
    src: "/images/courses/housekeepingoperation.png",
    alt: {
      en: "Houskeeping Operation training at ORYX",
      my: "ORYX တွင် အိပ်ခန်းဆောင်ထိန်းသိမ်းရေး သင်တန်း",
    },
  },
  "food-and-beverage-service": {
    src: "/images/courses/food-and-beverage-service.png",
    alt: {
      en: "Food and Beverage service training at ORYX",
      my: "ORYX တွင် အစားအသောက်နှင့် ဝန်ဆောင်မှု လက်တွေ့သင်တန်း",
    }
  },
  "galley-utility-operation": {
    src: "/images/courses/galley-utility-operation.png",
    alt: {
      en: "Galley Utility Operation training at ORYX",
      my: "ORYX တွင် galley နှင့်ပတ်သတ်သော လက်တွေ့သင်တန်း"
    }
  }
};
