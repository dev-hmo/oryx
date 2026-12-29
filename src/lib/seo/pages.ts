import type { Metadata } from "next";
import type { Locale } from "@/lib/i18n/config";
import { buildPageMetadata } from "./metadata";

type Copy = { title: string; description: string; absoluteTitle?: boolean };

type StaticPageSeo = {
  path: string;
  en: Copy;
  my: Copy;
};

export const pageSeo = {
  home: {
    path: "/",
    en: {
      title: "ORYX Hospitality & Cruise Ship Training Center | Yangon, Myanmar",
      description:
        "Professional hospitality and cruise ship training in Yangon, Myanmar. Career-focused courses in food & beverage service, culinary arts, housekeeping, hotel operations and cruise ship careers.",
      absoluteTitle: true,
    },
    my: {
      title: "ORYX ဟိုတယ်နှင့် ခရုဇ်သင်္ဘော သင်တန်းကျောင်း | ရန်ကုန်၊ မြန်မာ",
      description:
        "ရန်ကုန်မြို့ရှိ ORYX ဟိုတယ်နှင့် ခရုဇ်သင်္ဘော သင်တန်းကျောင်းတွင် အစားအသောက်နှင့် အဖျော်ယမကာဝန်ဆောင်မှု၊ ချက်ပြုတ်မှု၊ အခန်းထိန်းသိမ်းမှု၊ ဟိုတယ်လုပ်ငန်းနှင့် ခရုဇ်သင်္ဘော အသက်မွေးဝမ်းကျောင်းသင်တန်းများကို လက်တွေ့သင်ကြားပေးပါသည်။",
      absoluteTitle: true,
    },
  },
  about: {
    path: "/about",
    en: {
      title: "About ORYX",
      description:
        "Learn about ORYX Hospitality & Cruise Ship Training Center in Yangon, our vision, mission, values and practical training approach.",
    },
    my: {
      title: "ကျွန်ုပ်တို့အကြောင်း",
      description:
        "ORYX ဟိုတယ်နှင့် ခရုဇ်သင်္ဘော သင်တန်းကျောင်းအကြောင်း၊ ရည်မှန်းချက်၊ တန်ဖိုးထားမှုများနှင့် လက်တွေ့သင်ကြားမှုနည်းလမ်းများကို လေ့လာပါ။",
    },
  },
  admission: {
    path: "/admission",
    en: {
      title: "Admission Inquiry",
      description:
        "Apply for admission to ORYX Hospitality & Cruise Ship Training Center. Send an inquiry about course dates, fees, requirements and available seats.",
    },
    my: {
      title: "ဝင်ခွင့်လျှောက်ထားရန်",
      description:
        "ORYX သင်တန်းများအတွက် စတင်မည့်ရက်၊ သင်တန်းကြေး၊ လိုအပ်ချက်များနှင့် လစ်လပ်နေရာများအကြောင်း စုံစမ်းမေးမြန်းပါ။",
    },
  },
  campus: {
    path: "/campus",
    en: {
      title: "Campus & Facilities",
      description:
        "Visit ORYX Hospitality & Cruise Ship Training Center at Asia Plaza, Kyauktada Township, Yangon, Myanmar.",
    },
    my: {
      title: "ကျောင်းဝင်းနှင့် သင်ကြားရေးနေရာ",
      description:
        "ORYX ဟိုတယ်နှင့် ခရုဇ်သင်္ဘော သင်တန်းကျောင်း၏ ကျောင်းဝင်းနှင့် သင်ကြားရေးနေရာများကို ရန်ကုန်မြို့တွင် ကြည့်ရှုပါ။",
    },
  },
  contact: {
    path: "/contact",
    en: {
      title: "Contact",
      description:
        "Contact ORYX Hospitality & Cruise Ship Training Center in Yangon. Phone 09 777 379 000 or 09 777 118 720, Viber/WhatsApp +959 421 139 022.",
    },
    my: {
      title: "ဆက်သွယ်ရန်",
      description:
        "ORYX သင်တန်းကျောင်းကို ဖုန်း ၀၉ ၇၇၇ ၃၇၉ ၀၀၀၊ ၀၉ ၇၇၇ ၁၁၈ ၇၂၀ သို့မဟုတ် Viber/WhatsApp +959 421 139 022 မှ ဆက်သွယ်ပါ။",
    },
  },
  courses: {
    path: "/courses",
    en: {
      title: "Courses",
      description:
        "Explore hospitality and cruise ship training programs at ORYX: food & beverage service, culinary production, cruise ship careers, hotel operations, housekeeping and galley utility.",
    },
    my: {
      title: "သင်တန်းများ",
      description:
        "ဟိုတယ်နှင့် ခရုဇ်သင်္ဘော သင်တန်းများ — အစားအသောက်နှင့် အဖျော်ယမကာ ဝန်ဆောင်မှု၊ ချက်ပြုတ်မှု၊ ခရုဇ်သင်္ဘော အသက်မွေးဝမ်းကျောင်း၊ ဟိုတယ်လုပ်ငန်း၊ မီးဖိုချောင်အထောက်ကူနှင့် အခန်းထိန်းသိမ်းမှု သင်တန်းများ။",
    },
  },
  instructors: {
    path: "/instructors",
    en: {
      title: "Instructors",
      description:
        "ORYX faculty areas: culinary arts, food & beverage service, housekeeping, front office and cruise ship operations. Verified instructor profiles are published only after confirmation.",
    },
    my: {
      title: "ဆရာ၊ ဆရာမများ",
      description:
        "ORYX ၏ ဆရာ၊ ဆရာမများနှင့် သင်ကြားရေးနယ်ပယ်များ — ချက်ပြုတ်မှု၊ အစားအသောက်ဝန်ဆောင်မှု၊ အခန်းထိန်းသိမ်းမှု၊ ဧည့်ကြိုဌာနနှင့် ခရုဇ်သင်္ဘောလုပ်ငန်း။",
    },
  },
  news: {
    path: "/news",
    en: {
      title: "News & Events",
      description:
        "Announcements and upcoming course batches at ORYX Hospitality & Cruise Ship Training Center. Confirmed dates are published here.",
    },
    my: {
      title: "သတင်းနှင့် ဖြစ်ရပ်များ",
      description:
        "ORYX သင်တန်းအသုတ်သစ်များ၊ သင်တန်းစတင်မည့်ရက်များနှင့် သတင်းအချက်အလက်များကို ဤနေရာတွင် ကြေညာပါသည်။",
    },
  },
  stories: {
    path: "/student-stories",
    en: {
      title: "Student Stories",
      description:
        "Verified ORYX student stories are published here with permission. No testimonials are currently published.",
    },
    my: {
      title: "ကျောင်းသားအတွေ့အကြုံများ",
      description:
        "ORYX ကျောင်းသားများနှင့် ကျောင်းသားဟောင်းများ၏ ခွင့်ပြုချက်ရယူထားသော အတွေ့အကြုံများကို ဤနေရာတွင် ဖော်ပြပါသည်။",
    },
  },
} satisfies Record<string, StaticPageSeo>;

export type StaticPageKey = keyof typeof pageSeo;

export function staticPageMetadata(key: StaticPageKey, locale: Locale): Metadata {
  const page = pageSeo[key];
  const copy = page[locale];
  return buildPageMetadata({
    locale,
    path: page.path,
    title: copy.title,
    description: copy.description,
    absoluteTitle: "absoluteTitle" in copy ? Boolean(copy.absoluteTitle) : false,
  });
}
