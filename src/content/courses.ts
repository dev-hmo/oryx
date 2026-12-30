import type { LocalizedText } from "@/lib/i18n/config";
import type { TranslationKey } from "@/lib/i18n/dictionary";

export type CourseCategory =
  | "hospitality"
  | "culinary"
  | "maritime"
  | "operations";

export type CurriculumModule = {
  title: LocalizedText;
  topics: LocalizedText[];
};

export type Course = {
  slug: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  category: CourseCategory;
  summary: LocalizedText;
  description: LocalizedText;
  duration: LocalizedText;
  schedule: LocalizedText;
  time: LocalizedText;
  startDate: LocalizedText;
  batch: LocalizedText;
  /** Confirmed course fee text for display. */
  fee: LocalizedText;
  /** Numeric fee in MMK for schema.org Offer. */
  feeAmount: number;
  objectives: LocalizedText[];
  curriculum: CurriculumModule[];
  requirements: LocalizedText[];
  trainingMethod: LocalizedText[];
  upcoming?: boolean;
  featured?: boolean;
};

const courseWithPendingDetails = (
  slug: string,
  title: LocalizedText,
  category: CourseCategory,
): Course => ({
  slug,
  title,
  subtitle: {
    en: "ORYX training class",
    my: "ORYX သင်တန်း",
  },
  category,
  summary: {
    en: "Contact ORYX for confirmed details about this course.",
    my: "ဤသင်တန်း၏ အသေးစိတ်အချက်အလက်များကို ORYX သို့ ဆက်သွယ်မေးမြန်းနိုင်ပါသည်။",
  },
  description: {
    en: "Contact ORYX for course duration, schedule, fee and intake information.",
    my: "သင်တန်းကာလ၊ အချိန်ဇယား၊ သင်တန်းကြေးနှင့် သင်တန်းအပ်လက်ခံမှုတို့ကို ORYX သို့ ဆက်သွယ်မေးမြန်းပါ။",
  },
  duration: { en: "To be confirmed", my: "အတည်ပြုရန်ကျန်ရှိ" },
  schedule: { en: "To be confirmed", my: "အတည်ပြုရန်ကျန်ရှိ" },
  time: { en: "To be confirmed", my: "အတည်ပြုရန်ကျန်ရှိ" },
  startDate: { en: "To be confirmed", my: "အတည်ပြုရန်ကျန်ရှိ" },
  batch: { en: "To be confirmed", my: "အတည်ပြုရန်ကျန်ရှိ" },
  fee: { en: "To be confirmed", my: "အတည်ပြုရန်ကျန်ရှိ" },
  feeAmount: 0,
  objectives: [],
  curriculum: [],
  requirements: [],
  trainingMethod: [],
});

const additionalCourses: Course[] = [
  {
    ...courseWithPendingDetails("front-office-operation", { en: "Front Office Operation", my: "ဧည့်ကြိုဌာန လုပ်ငန်း" }, "hospitality"),
    summary: { en: "Front office operations training for hospitality service.", my: "ဟိုတယ်ဝန်ဆောင်မှု ဧည့်ကြိုဌာန လုပ်ငန်းသင်တန်း။" },
    fee: { en: "300,000 MMK (on-campus / online group); 500,000 MMK (online one-to-one)", my: "၃၀၀,၀၀၀ ကျပ် (ကျောင်းတက် / online အုပ်စု); ၅၀၀,၀၀၀ ကျပ် (online တစ်ဦးချင်း)" },
    feeAmount: 300000,
  },
  courseWithPendingDetails("hospitality-english-language", { en: "Hospitality English Language Class", my: "ဟိုတယ်ဝန်ဆောင်မှု အင်္ဂလိပ်ဘာသာ သင်တန်း" }, "hospitality"),
  { ...courseWithPendingDetails("hospitality-thailand-language", { en: "Hospitality Thailand Language Class", my: "ဟိုတယ်ဝန်ဆောင်မှု ထိုင်းဘာသာ သင်တန်း" }, "hospitality"), upcoming: true },
  courseWithPendingDetails("hospitality-german-language", { en: "Hospitality German Language Class", my: "ဟိုတယ်ဝန်ဆောင်မှု ဂျာမန်ဘာသာ သင်တန်း" }, "hospitality"),
  {
    ...courseWithPendingDetails("supervision-training", { en: "Supervision Training Class", my: "ကြီးကြပ်ရေး သင်တန်း" }, "operations"),
    summary: { en: "Supervision training for hospitality operations.", my: "ဟိုတယ်ဝန်ဆောင်မှု လုပ်ငန်းများအတွက် ကြီးကြပ်ရေးသင်တန်း။" },
    fee: { en: "500,000 MMK", my: "၅၀၀,၀၀၀ ကျပ်" },
    feeAmount: 500000,
  },
  courseWithPendingDetails("management-training", { en: "Management Training Class", my: "စီမံခန့်ခွဲမှု သင်တန်း" }, "operations"),
];

export const courses: Course[] = [
  {
    slug: "food-and-beverage-service",
    title: {
      en: "Food & Beverage Service",
      my: "အစားအသောက်နှင့် ဝန်ဆောင်မှု",
    },
    subtitle: {
      en: "Professional service staff training",
      my: "ပရော်ဖက်ရှင်နယ် ဝန်ဆောင်မှုဝန်ထမ်း သင်တန်း",
    },
    category: "hospitality",
    summary: {
      en: "Learn international service standards for hotels, restaurants and cruise ship dining rooms through theory and practical training.",
      my: "ဟိုတယ်၊ စားသောက်ဆိုင်နှင့် ခရုဇ်သင်္ဘော စားသောက်ခန်းများအတွက် နိုင်ငံတကာ ဝန်ဆောင်မှုစံနှုန်းများကို သီအိုရီနှင့် လက်တွေ့ဖြင့် သင်ယူပါ။",
    },
    description: {
      en: "This program focuses on the daily work of a professional service attendant. Students learn how a restaurant is prepared, how guests are received, how orders are taken and served, and how a service team works together during busy periods. Grooming, hygiene and professional communication are built into every session.",
      my: "ဤသင်တန်းသည် ပရော်ဖက်ရှင်နယ် ဝန်ဆောင်မှုဝန်ထမ်းတစ်ဦး၏ နေ့စဉ်လုပ်ငန်းများကို အဓိကထားပါသည်။ စားသောက်ဆိုင် ပြင်ဆင်ပုံ၊ ဧည့်သည်များကို ကြိုဆိုပုံ၊ အော်ဒါယူပြီး ဝန်ဆောင်မှုပေးပုံနှင့် အလုပ်များသည့်အချိန်တွင် အဖွဲ့လိုက် လုပ်ဆောင်ပုံတို့ကို သင်ယူပါသည်။ ကိုယ်ပိုင်အသွင်အပြင်၊ တစ်ကိုယ်ရေသန့်ရှင်းမှုနှင့် ပရော်ဖက်ရှင်နယ် ဆက်သွယ်မှုကို သင်ခန်းစာတိုင်းတွင် ထည့်သွင်း သင်ကြားပါသည်။",
    },
    duration: { en: "4 weeks", my: "၄ ပတ်" },
    schedule: {
      en: "Wednesday, Thursday, Friday",
      my: "ဗုဒ္ဓဟူး၊ ကြာသပတေး၊ သောကြာ",
    },
    time: {
      en: "1:00 PM – 4:00 PM",
      my: "နေ့လည် ၁:၀၀ – နေ့လယ် ၄:၀၀",
    },
    startDate: { en: "Last week of Jan 2027", my: "၂၀၂၇ ဇန်နဝါရီလကုန်အပတ်" },
    batch: { en: "Next batch", my: "လာမည့်အသုတ်" },
    fee: { en: "300,000 MMK", my: "၃၀၀,၀၀၀ ကျပ်" },
    feeAmount: 300000,
    objectives: [
      {
        en: "Set up and reset a restaurant table to a professional standard.",
        my: "စားပွဲတစ်ခုကို ပရော်ဖက်ရှင်နယ် စံနှုန်းအတိုင်း ပြင်ဆင်ပြီး ပြန်လည်စီစဉ်နိုင်ရန်။",
      },
      {
        en: "Greet guests, take orders and serve food and beverages correctly.",
        my: "ဧည့်သည်များကို ကြိုဆိုပြီး အော်ဒါယူကာ အစားအသောက်နှင့် သောက်ရေသန့်များကို မှန်ကန်စွာ ဝန်ဆောင်မှုပေးနိုင်ရန်။",
      },
      {
        en: "Apply grooming, hygiene and service etiquette in a working restaurant.",
        my: "စားသောက်ဆိုင် အလုပ်ခွင်တွင် ကိုယ်ပိုင်အသွင်အပြင်၊ သန့်ရှင်းရေးနှင့် ဝန်ဆောင်မှု အပြုအမူများကို ကျင့်သုံးနိုင်ရန်။",
      },
      {
        en: "Handle guest requests and complaints politely and professionally.",
        my: "ဧည့်သည်များ၏ တောင်းဆိုမှုနှင့် တိုင်ကြားချက်များကို ယဉ်ကျေးပြီး ပရော်ဖက်ရှင်နယ်စွာ ကိုင်တွယ်နိုင်ရန်။",
      },
      {
        en: "Work as part of a service team during peak service periods.",
        my: "အလုပ်များသော ဝန်ဆောင်မှုအချိန်များတွင် ဝန်ဆောင်မှုအဖွဲ့၏ တစ်စိတ်တစ်ပိုင်းအဖြစ် လုပ်ဆောင်နိုင်ရန်။",
      },
    ],
    curriculum: [
      {
        title: {
          en: "Module 1 · Restaurant preparation",
          my: "Module 1 · စားသောက်ဆိုင် ပြင်ဆင်မှု",
        },
        topics: [
          {
            en: "Table setup, linen, glassware and cutlery",
            my: "စားပွဲပြင်ဆင်မှု၊ အထည်၊ ဖန်ခွက်နှင့် ဇွန်းခက်ရင်းများ",
          },
          {
            en: "Service station preparation and mis-en-place",
            my: "ဝန်ဆောင်မှုစခန်း ပြင်ဆင်မှုနှင့် mis-en-place",
          },
          {
            en: "Restaurant opening and closing checks",
            my: "စားသောက်ဆိုင် ဖွင့်/ပိတ် စစ်ဆေးမှုများ",
          },
        ],
      },
      {
        title: {
          en: "Module 2 · Service sequence",
          my: "Module 2 · ဝန်ဆောင်မှု အစီအစဉ်",
        },
        topics: [
          {
            en: "Greeting, seating and presenting the menu",
            my: "ကြိုဆိုမှု၊ နေရာချထားမှုနှင့် မီနူး တင်ပြမှု",
          },
          {
            en: "Order taking, upselling and order communication",
            my: "အော်ဒါယူမှု၊ အရောင်းမြှင့်တင်မှုနှင့် အော်ဒါ ဆက်သွယ်မှု",
          },
          {
            en: "Serving, clearing and billing",
            my: "ဝန်ဆောင်မှုပေးမှု၊ စားပွဲရှင်းလင်းမှုနှင့် ငွေရှင်းမှု",
          },
        ],
      },
      {
        title: {
          en: "Module 3 · Professional behaviour",
          my: "Module 3 · ပရော်ဖက်ရှင်နယ် အပြုအမူ",
        },
        topics: [
          {
            en: "Grooming, posture and personal presentation",
            my: "ကိုယ်ပိုင်အသွင်အပြင်၊ ကိုယ်ဟန်နှင့် တင်ပြမှု",
          },
          {
            en: "Guest communication and complaint handling",
            my: "ဧည့်သည်ဆက်သွယ်မှုနှင့် တိုင်ကြားချက် ကိုင်တွယ်မှု",
          },
          {
            en: "Teamwork during peak service",
            my: "အလုပ်များချိန် အဖွဲ့လိုက် လုပ်ဆောင်မှု",
          },
        ],
      },
      {
        title: {
          en: "Module 4 · Food safety",
          my: "Module 4 · အစားအသောက် ဘေးကင်းရေး",
        },
        topics: [
          {
            en: "Personal hygiene and safe food handling",
            my: "တစ်ကိုယ်ရေသန့်ရှင်းမှုနှင့် အစားအသောက် ဘေးကင်းစွာ ကိုင်တွယ်မှု",
          },
          {
            en: "Allergen and dietary awareness",
            my: "ဓာတ်မတည့်မှုနှင့် အစားအသောက် ကန့်သတ်ချက် အသိပညာ",
          },
          {
            en: "Cleanliness checks in the service area",
            my: "ဝန်ဆောင်မှုနေရာ သန့်ရှင်းရေး စစ်ဆေးမှုများ",
          },
        ],
      },
    ],
    requirements: [
      {
        en: "Genuine interest in a hospitality service career.",
        my: "ဟိုတယ်ဝန်ဆောင်မှု အသက်မွေးဝမ်းကျောင်းကို စိတ်ဝင်စားမှု ရှိရန်။",
      },
      {
        en: "Willingness to practise in a group and follow professional standards.",
        my: "အဖွဲ့လိုက် လေ့ကျင့်ရန်နှင့် ပရော်ဖက်ရှင်နယ် စံနှုန်းများကို လိုက်နာရန် ဆန္ဒရှိရန်။",
      },
      {
        en: "Regular attendance for practical sessions.",
        my: "လက်တွေ့သင်ခန်းစာများကို ပုံမှန် တက်ရောက်နိုင်ရန်။",
      },
    ],
    trainingMethod: [
      {
        en: "Trainer demonstrations of restaurant service sequences.",
        my: "စားသောက်ဆိုင် ဝန်ဆောင်မှု အစီအစဉ်များကို ဆရာမှ သရုပ်ပြခြင်း။",
      },
      {
        en: "Guided practice in a training restaurant setup.",
        my: "သင်တန်း စားသောက်ဆိုင် ပြင်ဆင်မှုတွင် လမ်းညွှန်မှုဖြင့် လေ့ကျင့်ခြင်း။",
      },
      {
        en: "Direct feedback against service standards.",
        my: "ဝန်ဆောင်မှုစံနှုန်းများနှင့် နှိုင်းယှဉ်၍ တိုက်ရိုက် အကြံပြုချက် ပေးခြင်း။",
      },
    ],
    featured: true,
  },
  {
    slug: "housekeeping-operation",
    title: {
      en: "Housekeeping Operation",
      my: "အခန်းထိန်းသိမ်းမှု လုပ်ငန်း",
    },
    subtitle: {
      en: "International standard room management",
      my: "နိုင်ငံတကာ စံနှုန်း အခန်းစီမံခန့်ခွဲမှု",
    },
    category: "operations",
    summary: {
      en: "Learn hotel and cruise ship housekeeping standards, room cleaning sequences, chemical handling and professional guest service.",
      my: "ဟိုတယ်နှင့် ခရုဇ်သင်္ဘော အခန်းထိန်းသိမ်းမှု စံနှုန်းများ၊ အခန်းသန့်ရှင်းရေး အစီအစဉ်များ၊ ဓာတုပစ္စည်း ကိုင်တွယ်မှုနှင့် ပရော်ဖက်ရှင်နယ် ဧည့်သည်ဝန်ဆောင်မှုကို သင်ယူပါ။",
    },
    description: {
      en: "This program covers the work of a professional room attendant in a hotel or cruise ship. Students learn room types, cleaning sequences, bed making, bathroom standards, chemical safety and the communication expected when working in guest areas.",
      my: "ဤသင်တန်းသည် ဟိုတယ် သို့မဟုတ် ခရုဇ်သင်္ဘောရှိ ပရော်ဖက်ရှင်နယ် အခန်းဝန်ဆောင်မှုဝန်ထမ်း၏ လုပ်ငန်းများကို ဖုံးလွှမ်းထားပါသည်။ အခန်းအမျိုးအစားများ၊ သန့်ရှင်းရေး အစီအစဉ်များ၊ အိပ်ရာပြင်ဆင်မှု၊ ရေချိုးခန်း စံနှုန်းများ၊ ဓာတုပစ္စည်း ဘေးကင်းရေးနှင့် ဧည့်သည်နေရာများတွင် လုပ်ကိုင်ရာတွင် လိုအပ်သော ဆက်သွယ်မှုတို့ကို သင်ယူပါသည်။",
    },
    duration: { en: "6 weeks", my: "၆ ပတ်" },
    schedule: {
      en: "Saturday, Sunday",
      my: "စနေ, တနင်္ဂနွေ",
    },
    time: {
      en: "9:00 AM – 12:00 PM",
      my: "နံနက် ၉:၀၀ – နေ့လယ် ၁၂:၀၀",
    },
    startDate: { en: "Announced on News & Events", my: "သတင်းနှင့် ဖြစ်ရပ်များတွင် ကြေညာမည်" },
    batch: { en: "Next batch", my: "လာမည့်အသုတ်" },
    fee: { en: "300,000 MMK", my: "၃၀၀,၀၀၀ ကျပ်" },
    feeAmount: 300000,
    objectives: [
      {
        en: "Understand housekeeping roles, standards and room types.",
        my: "အခန်းထိန်းသိမ်းမှု ရာထူးများ၊ စံနှုန်းများနှင့် အခန်းအမျိုးအစားများကို နားလည်ရန်။",
      },
      {
        en: "Clean and prepare a guest room in the correct sequence.",
        my: "ဧည့်သည်အခန်းကို မှန်ကန်သော အစီအစဉ်အတိုင်း သန့်ရှင်းပြင်ဆင်နိုင်ရန်။",
      },
      {
        en: "Make beds and present bathrooms to hotel standards.",
        my: "ဟိုတယ်စံနှုန်းအတိုင်း အိပ်ရာပြင်ဆင်ပြီး ရေချိုးခန်းများကို တင်ပြနိုင်ရန်။",
      },
      {
        en: "Use cleaning chemicals and equipment safely.",
        my: "သန့်ရှင်းရေး ဓာတုပစ္စည်းများနှင့် ကိရိယာများကို ဘေးကင်းစွာ အသုံးပြုနိုင်ရန်။",
      },
      {
        en: "Communicate professionally with guests and colleagues.",
        my: "ဧည့်သည်များနှင့် လုပ်ဖော်ကိုင်ဖက်များနှင့် ပရော်ဖက်ရှင်နယ်စွာ ဆက်သွယ်နိုင်ရန်။",
      },
    ],
    curriculum: [
      {
        title: {
          en: "Module 1 · Department & standards",
          my: "Module 1 · ဌာနနှင့် စံနှုန်းများ",
        },
        topics: [
          {
            en: "Housekeeping roles and responsibilities",
            my: "အခန်းထိန်းသိမ်းမှု ရာထူးများနှင့် တာဝန်များ",
          },
          {
            en: "Hotel standards and SOP awareness",
            my: "ဟိုတယ်စံနှုန်းများနှင့် SOP အသိပညာ",
          },
          {
            en: "Guest room types and layout",
            my: "ဧည့်သည်အခန်း အမျိုးအစားများနှင့် ဖွဲ့စည်းမှု",
          },
        ],
      },
      {
        title: {
          en: "Module 2 · Room cleaning sequence",
          my: "Module 2 · အခန်းသန့်ရှင်းရေး အစီအစဉ်",
        },
        topics: [
          {
            en: "Entering a room and safety checks",
            my: "အခန်းထဲ ဝင်ရောက်မှုနှင့် ဘေးကင်းရေး စစ်ဆေးမှုများ",
          },
          {
            en: "Bed making and linen standards",
            my: "အိပ်ရာပြင်ဆင်မှုနှင့် အထည်စံနှုန်းများ",
          },
          {
            en: "Bathroom cleaning and presentation",
            my: "ရေချိုးခန်း သန့်ရှင်းရေးနှင့် တင်ပြမှု",
          },
        ],
      },
      {
        title: {
          en: "Module 3 · Chemicals & equipment",
          my: "Module 3 · ဓာတုပစ္စည်းနှင့် ကိရိယာများ",
        },
        topics: [
          {
            en: "Cleaning chemicals and safe dilution",
            my: "သန့်ရှင်းရေး ဓာတုပစ္စည်းများနှင့် ဘေးကင်းစွာ ရောစပ်မှု",
          },
          {
            en: "Equipment use and maintenance",
            my: "ကိရိယာ အသုံးပြုမှုနှင့် ထိန်းသိမ်းမှု",
          },
          {
            en: "Hygiene, safety and waste handling",
            my: "သန့်ရှင်းရေး၊ ဘေးကင်းရေးနှင့် အမှိုက် ကိုင်တွယ်မှု",
          },
        ],
      },
      {
        title: {
          en: "Module 4 · Guest service",
          my: "Module 4 · ဧည့်သည်ဝန်ဆောင်မှု",
        },
        topics: [
          {
            en: "Guest privacy and professional conduct",
            my: "ဧည့်သည် ကိုယ်ရေးကိုယ်တာနှင့် ပရော်ဖက်ရှင်နယ် အပြုအမူ",
          },
          {
            en: "Requests, complaints and reporting",
            my: "တောင်းဆိုမှု၊ တိုင်ကြားချက်နှင့် အစီရင်ခံမှု",
          },
          {
            en: "Teamwork and shift handover",
            my: "အဖွဲ့လိုက်လုပ်ဆောင်မှုနှင့် အလှည့်ကျ တာဝန်လွှဲပြောင်းမှု",
          },
        ],
      },
    ],
    requirements: [
      {
        en: "Interest in hotel or cruise ship housekeeping work.",
        my: "ဟိုတယ် သို့မဟုတ် ခရုဇ်သင်္ဘော အခန်းထိန်းသိမ်းမှုလုပ်ငန်းကို စိတ်ဝင်စားမှု ရှိရန်။",
      },
      {
        en: "Willingness to follow hygiene, safety and guest privacy rules.",
        my: "သန့်ရှင်းရေး၊ ဘေးကင်းရေးနှင့် ဧည့်သည်ကိုယ်ရေးကိုယ်တာ စည်းမျဉ်းများကို လိုက်နာရန် ဆန္ဒရှိရန်။",
      },
      {
        en: "Regular attendance for practical sessions.",
        my: "လက်တွေ့သင်ခန်းစာများကို ပုံမှန် တက်ရောက်နိုင်ရန်။",
      },
    ],
    trainingMethod: [
      {
        en: "Demonstration of room cleaning sequences.",
        my: "အခန်းသန့်ရှင်းရေး အစီအစဉ်များကို သရုပ်ပြခြင်း။",
      },
      {
        en: "Practical room setup and inspection exercises.",
        my: "လက်တွေ့ အခန်းပြင်ဆင်မှုနှင့် စစ်ဆေးမှု လေ့ကျင့်ခန်းများ။",
      },
      {
        en: "Feedback against hotel room standards.",
        my: "ဟိုတယ်အခန်း စံနှုန်းများနှင့် နှိုင်းယှဉ် အကြံပြုချက်။",
      },
    ],
  },
  {
    slug: "chef-food-production",
    title: {
      en: "Chef / Food Production",
      my: "ချက်ပြုတ်မှု / အစားအသောက် ထုတ်လုပ်မှု",
    },
    subtitle: {
      en: "Professional culinary career training",
      my: "ပရော်ဖက်ရှင်နယ် ချက်ပြုတ် အသက်မွေးဝမ်းကျောင်း သင်တန်း",
    },
    category: "culinary",
    summary: {
      en: "Build professional kitchen skills for hotels, restaurants and cruise ship galleys, with a strong focus on food safety and practical production.",
      my: "ဟိုတယ်၊ စားသောက်ဆိုင်နှင့် ခရုဇ်သင်္ဘော မီးဖိုချောင်များအတွက် ပရော်ဖက်ရှင်နယ် ချက်ပြုတ်ကျွမ်းကျင်မှုကို တည်ဆောက်ပါ။ အစားအသောက် ဘေးကင်းရေးနှင့် လက်တွေ့ ထုတ်လုပ်မှုကို အဓိကထားပါသည်။",
    },
    description: {
      en: "This program introduces the organisation, safety and technique of a professional kitchen. Students learn knife skills, basic cooking methods, stocks, soups and sauces, and the workflow needed to produce food consistently. The course is taught through demonstration and repeated practical work.",
      my: "ဤသင်တန်းသည် ပရော်ဖက်ရှင်နယ် မီးဖိုချောင်၏ ဖွဲ့စည်းမှု၊ ဘေးကင်းရေးနှင့် နည်းစနစ်များကို မိတ်ဆက်ပေးပါသည်။ ဓားအသုံးပြုမှု၊ အခြေခံ ချက်ပြုတ်နည်းများ၊ အရည်ပြုတ်ရည်၊ ဟင်းရည်နှင့် ဆော့စ်များအပြင် အစားအသောက်ကို တူညီစွာ ထုတ်လုပ်နိုင်ရန် လုပ်ငန်းစဉ်များကို သင်ယူပါသည်။ သရုပ်ပြမှုနှင့် ထပ်ခါတလဲလဲ လက်တွေ့လုပ်ဆောင်မှုဖြင့် သင်ကြားပါသည်။",
    },
    duration: { en: "1.5 months", my: "၁.၅ လ" },
    schedule: { en: "Saturday and Sunday", my: "စနေ၊ တနင်္ဂနွေ" },
    time: {
      en: "9:00 AM – 12:00 PM",
      my: "နံနက် ၉:၀၀ – နေ့လယ် ၁၂:၀၀",
    },
    startDate: { en: "Announced on News & Events", my: "သတင်းနှင့် ဖြစ်ရပ်များတွင် ကြေညာမည်" },
    batch: { en: "Next batch", my: "လာမည့်အသုတ်" },
    fee: { en: "300,000 MMK", my: "၃၀၀,၀၀၀ ကျပ်" },
    feeAmount: 300000,
    objectives: [
      {
        en: "Work safely and hygienically in a professional kitchen.",
        my: "ပရော်ဖက်ရှင်နယ် မီးဖိုချောင်တွင် ဘေးကင်းပြီး သန့်ရှင်းစွာ လုပ်ဆောင်နိုင်ရန်။",
      },
      {
        en: "Use knives and kitchen equipment correctly.",
        my: "ဓားနှင့် မီးဖိုချောင် ကိရိယာများကို မှန်ကန်စွာ အသုံးပြုနိုင်ရန်။",
      },
      {
        en: "Prepare basic stocks, soups, sauces and dishes using standard methods.",
        my: "စံနှုန်းနည်းလမ်းများဖြင့် အခြေခံ အရည်ပြုတ်ရည်၊ ဟင်းရည်၊ ဆော့စ်နှင့် ဟင်းများ ပြင်ဆင်နိုင်ရန်။",
      },
      {
        en: "Organise a workstation and follow a production sequence.",
        my: "အလုပ်ခုံကို စနစ်တကျ စီစဉ်ပြီး ထုတ်လုပ်မှု အစီအစဉ်အတိုင်း လုပ်ဆောင်နိုင်ရန်။",
      },
      {
        en: "Understand food cost, portion control and waste awareness.",
        my: "အစားအသောက် ကုန်ကျစရိတ်၊ ပမာဏ ထိန်းချုပ်မှုနှင့် အလေအလွင့် လျှော့ချမှုကို နားလည်ရန်။",
      },
    ],
    curriculum: [
      {
        title: {
          en: "Module 1 · Kitchen organisation & safety",
          my: "Module 1 · မီးဖိုချောင် ဖွဲ့စည်းမှုနှင့် ဘေးကင်းရေး",
        },
        topics: [
          {
            en: "Kitchen sections, roles and workflow",
            my: "မီးဖိုချောင် ဌာနများ၊ ရာထူးများနှင့် လုပ်ငန်းစဉ်",
          },
          {
            en: "Personal hygiene, food safety and sanitation",
            my: "တစ်ကိုယ်ရေသန့်ရှင်းမှု၊ အစားအသောက် ဘေးကင်းရေးနှင့် သန့်ရှင်းရေး",
          },
          {
            en: "Safe use of equipment and chemicals",
            my: "ကိရိယာနှင့် ဓာတုပစ္စည်းများကို ဘေးကင်းစွာ အသုံးပြုမှု",
          },
        ],
      },
      {
        title: {
          en: "Module 2 · Knife skills & preparation",
          my: "Module 2 · ဓားကျွမ်းကျင်မှုနှင့် ပြင်ဆင်မှု",
        },
        topics: [
          {
            en: "Knife handling, cuts and safety",
            my: "ဓားကိုင်တွယ်မှု၊ ဖြတ်တောက်ပုံနှင့် ဘေးကင်းရေး",
          },
          {
            en: "Vegetable, meat and fish preparation",
            my: "အသီးအရွက်၊ အသားနှင့် ငါး ပြင်ဆင်မှု",
          },
          {
            en: "Mis-en-place and station setup",
            my: "mis-en-place နှင့် အလုပ်ခုံ ပြင်ဆင်မှု",
          },
        ],
      },
      {
        title: {
          en: "Module 3 · Cooking methods",
          my: "Module 3 · ချက်ပြုတ်နည်းများ",
        },
        topics: [
          {
            en: "Stocks, soups and sauces",
            my: "အရည်ပြုတ်ရည်၊ ဟင်းရည်နှင့် ဆော့စ်များ",
          },
          {
            en: "Dry and moist cooking methods",
            my: "ခြောက်သွေ့နှင့် အရည်အသုံးပြု ချက်ပြုတ်နည်းများ",
          },
          {
            en: "Western and Asian dishes",
            my: "အနောက်တိုင်းနှင့် အာရှ ဟင်းလျာများ",
          },
        ],
      },
      {
        title: {
          en: "Module 4 · Menu & cost control",
          my: "Module 4 · မီနူးနှင့် ကုန်ကျစရိတ် ထိန်းချုပ်မှု",
        },
        topics: [
          {
            en: "Menu planning and balance",
            my: "မီနူး စီစဉ်မှုနှင့် ဟင်းလျာ ဟန်ချက်ညီမှု",
          },
          {
            en: "Portion control and food cost basics",
            my: "ပမာဏ ထိန်းချုပ်မှုနှင့် အစားအသောက် ကုန်ကျစရိတ် အခြေခံ",
          },
          {
            en: "Waste reduction and storage",
            my: "အလေအလွင့် လျှော့ချမှုနှင့် သိုလှောင်မှု",
          },
        ],
      },
    ],
    requirements: [
      {
        en: "Interest in a professional culinary career.",
        my: "ပရော်ဖက်ရှင်နယ် ချက်ပြုတ် အသက်မွေးဝမ်းကျောင်းကို စိတ်ဝင်စားမှု ရှိရန်။",
      },
      {
        en: "Willingness to follow hygiene and kitchen safety rules.",
        my: "သန့်ရှင်းရေးနှင့် မီးဖိုချောင် ဘေးကင်းရေး စည်းမျဉ်းများကို လိုက်နာရန် ဆန္ဒရှိရန်။",
      },
      {
        en: "Regular attendance for practical kitchen sessions.",
        my: "လက်တွေ့ မီးဖိုချောင် သင်ခန်းစာများကို ပုံမှန် တက်ရောက်နိုင်ရန်။",
      },
    ],
    trainingMethod: [
      {
        en: "Chef demonstrations of technique and workflow.",
        my: "နည်းစနစ်နှင့် လုပ်ငန်းစဉ်များကို ဆရာချက်ဖြင့် သရုပ်ပြခြင်း။",
      },
      {
        en: "Hands-on production with individual feedback.",
        my: "တစ်ဦးချင်း အကြံပြုချက်ဖြင့် လက်တွေ့ ထုတ်လုပ်မှု။",
      },
      {
        en: "Repeated practice against a standard recipe and method.",
        my: "စံနှုန်း ချက်ပြုတ်နည်းနှင့် နည်းလမ်းအတိုင်း ထပ်ခါတလဲလဲ လေ့ကျင့်မှု။",
      },
    ],
    featured: true,
  },
  {
    slug: "cruise-ship-career",
    upcoming: true,
    title: {
      en: "Cruise Ship Career",
      my: "ခရုဇ်သင်္ဘော အသက်မွေးဝမ်းကျောင်း",
    },
    subtitle: {
      en: "Complete maritime career program",
      my: "ပြည့်စုံသော သင်္ဘော အသက်မွေးဝမ်းကျောင်း သင်တန်း",
    },
    category: "maritime",
    summary: {
      en: "Prepare for entry-level cruise ship roles across galley, housekeeping, cabin service and food & beverage, including interview and grooming preparation.",
      my: "မီးဖိုချောင်၊ အခန်းထိန်းသိမ်းမှု၊ အခန်းဝန်ဆောင်မှုနှင့် အစားအသောက်ဝန်ဆောင်မှု ကဏ္ဍများတွင် ခရုဇ်သင်္ဘော အလုပ်ရာထူးများအတွက် ပြင်ဆင်ပါ။ အင်တာဗျူးနှင့် ကိုယ်ပိုင်အသွင်အပြင် ပြင်ဆင်မှုလည်း ပါဝင်ပါသည်။",
    },
    description: {
      en: "This program introduces the departments and routines of a cruise ship and the standards expected of crew members. Students cover galley utility, housekeeping, cabin steward duties and food & beverage service, then prepare for the interview and grooming expectations of cruise line recruiters.",
      my: "ဤသင်တန်းသည် ခရုဇ်သင်္ဘော၏ ဌာနများ၊ နေ့စဉ်လုပ်ငန်းစဉ်များနှင့် သင်္ဘောသားများထံမှ မျှော်လင့်သော စံနှုန်းများကို မိတ်ဆက်ပေးပါသည်။ မီးဖိုချောင် အထောက်ကူ၊ အခန်းထိန်းသိမ်းမှု၊ အခန်းဝန်ဆောင်မှုနှင့် အစားအသောက်ဝန်ဆောင်မှုတို့ကို သင်ယူပြီး ခရုဇ်လိုင်း ခေါ်ယူရေးမှူးများ၏ အင်တာဗျူးနှင့် ကိုယ်ပိုင်အသွင်အပြင် မျှော်လင့်ချက်များအတွက် ပြင်ဆင်ပါသည်။",
    },
    duration: { en: "1 month", my: "၁ လ" },
    schedule: {
      en: "Stay Tuned",
      my: "မကြာမီလာမည်",
    },
    time: {
      en: "Stay Tuned",
      my: "မကြာမီလာမည်",
    },
    startDate: { en: "Announced on News & Events", my: "သတင်းနှင့် ဖြစ်ရပ်များတွင် ကြေညာမည်" },
    batch: { en: "Next batch", my: "လာမည့်အသုတ်" },
    fee: { en: "300,000 MMK", my: "၃၀၀,၀၀၀ ကျပ်" },
    feeAmount: 300000,
    objectives: [
      {
        en: "Understand the main departments and entry-level roles on a cruise ship.",
        my: "ခရုဇ်သင်္ဘောရှိ အဓိကဌာနများနှင့် အခြေခံအဆင့် ရာထူးများကို နားလည်ရန်။",
      },
      {
        en: "Perform galley utility, housekeeping and cabin service tasks.",
        my: "မီးဖိုချောင် အထောက်ကူ၊ အခန်းထိန်းသိမ်းမှုနှင့် အခန်းဝန်ဆောင်မှု လုပ်ငန်းများကို လုပ်ဆောင်နိုင်ရန်။",
      },
      {
        en: "Apply food safety, hygiene and chemical handling awareness.",
        my: "အစားအသောက် ဘေးကင်းရေး၊ သန့်ရှင်းရေးနှင့် ဓာတုပစ္စည်း ကိုင်တွယ်မှု အသိပညာကို ကျင့်သုံးနိုင်ရန်။",
      },
      {
        en: "Present yourself professionally for a cruise line interview.",
        my: "ခရုဇ်လိုင်း အင်တာဗျူးအတွက် ပရော်ဖက်ရှင်နယ်စွာ တင်ပြနိုင်ရန်။",
      },
      {
        en: "Understand the expectations of living and working on board.",
        my: "သင်္ဘောပေါ်တွင် နေထိုင်ခြင်းနှင့် အလုပ်လုပ်ခြင်း၏ မျှော်လင့်ချက်များကို နားလည်ရန်။",
      },
    ],
    curriculum: [
      {
        title: {
          en: "Module 1 · Cruise ship departments",
          my: "Module 1 · ခရုဇ်သင်္ဘော ဌာနများ",
        },
        topics: [
          {
            en: "Hotel, food & beverage, housekeeping and galley departments",
            my: "ဟိုတယ်၊ အစားအသောက်၊ အခန်းထိန်းသိမ်းမှုနှင့် မီးဖိုချောင် ဌာနများ",
          },
          {
            en: "Entry-level roles and career progression",
            my: "အခြေခံအဆင့် ရာထူးများနှင့် အသက်မွေးဝမ်းကျောင်း တိုးတက်မှု",
          },
          {
            en: "Life on board and crew expectations",
            my: "သင်္ဘောပေါ် ဘဝနှင့် သင်္ဘောသား မျှော်လင့်ချက်များ",
          },
        ],
      },
      {
        title: {
          en: "Module 2 · Galley & housekeeping utility",
          my: "Module 2 · မီးဖိုချောင်နှင့် အခန်းထိန်းသိမ်းမှု အထောက်ကူ",
        },
        topics: [
          {
            en: "Dishwashing and pot washing procedures",
            my: "ပန်းကန်နှင့် အိုးခွက် ဆေးကြောမှု လုပ်ထုံးလုပ်နည်းများ",
          },
          {
            en: "Cleaning, sanitation and waste segregation",
            my: "သန့်ရှင်းရေး၊ ပိုးသတ်မှုနှင့် အမှိုက် ခွဲခြားမှု",
          },
          {
            en: "Chemical handling and safety data awareness",
            my: "ဓာတုပစ္စည်း ကိုင်တွယ်မှုနှင့် ဘေးကင်းရေး အချက်အလက် အသိပညာ",
          },
        ],
      },
      {
        title: {
          en: "Module 3 · Cabin & F&B service",
          my: "Module 3 · အခန်းနှင့် အစားအသောက် ဝန်ဆောင်မှု",
        },
        topics: [
          {
            en: "Cabin steward duties and room standards",
            my: "အခန်းဝန်ဆောင်မှု တာဝန်များနှင့် အခန်းစံနှုန်းများ",
          },
          {
            en: "Laundry operations and linen handling",
            my: "အဝတ်လျှော်မှုနှင့် အထည်များ ကိုင်တွယ်မှု",
          },
          {
            en: "Food & beverage attendant service",
            my: "အစားအသောက် ဝန်ဆောင်မှုဝန်ထမ်း ဝန်ဆောင်မှု",
          },
        ],
      },
      {
        title: {
          en: "Module 4 · Interview & grooming",
          my: "Module 4 · အင်တာဗျူးနှင့် ကိုယ်ပိုင်အသွင်အပြင်",
        },
        topics: [
          {
            en: "CV preparation and application documents",
            my: "CV ပြင်ဆင်မှုနှင့် လျှောက်လွှာ စာရွက်စာတမ်းများ",
          },
          {
            en: "Interview questions and professional answers",
            my: "အင်တာဗျူး မေးခွန်းများနှင့် ပရော်ဖက်ရှင်နယ် အဖြေများ",
          },
          {
            en: "Grooming, posture and first impressions",
            my: "ကိုယ်ပိုင်အသွင်အပြင်၊ ကိုယ်ဟန်နှင့် ပထမဆုံး အထင်အမြင်",
          },
        ],
      },
    ],
    requirements: [
      {
        en: "Interest in working in cruise ship hospitality operations.",
        my: "ခရုဇ်သင်္ဘော ဟိုတယ်ဝန်ဆောင်မှု လုပ်ငန်းတွင် အလုပ်လုပ်လိုစိတ် ရှိရန်။",
      },
      {
        en: "Willingness to learn several service departments.",
        my: "ဝန်ဆောင်မှုဌာနများစွာကို သင်ယူရန် ဆန္ဒရှိရန်။",
      },
      {
        en: "Regular attendance for practical sessions.",
        my: "လက်တွေ့သင်ခန်းစာများကို ပုံမှန် တက်ရောက်နိုင်ရန်။",
      },
    ],
    trainingMethod: [
      {
        en: "Department-based demonstrations and practical tasks.",
        my: "ဌာနအလိုက် သရုပ်ပြမှုနှင့် လက်တွေ့လုပ်ငန်းများ။",
      },
      {
        en: "Interview practice with feedback.",
        my: "အကြံပြုချက်ဖြင့် အင်တာဗျူး လေ့ကျင့်မှု။",
      },
      {
        en: "Grooming and professional presentation guidance.",
        my: "ကိုယ်ပိုင်အသွင်အပြင်နှင့် ပရော်ဖက်ရှင်နယ် တင်ပြမှု လမ်းညွှန်ချက်။",
      },
    ],
    featured: true,
  },
  {
    slug: "hotel-operation",
    title: {
      en: "Hotel Operation",
      my: "ဟိုတယ် လုပ်ငန်း",
    },
    subtitle: {
      en: "Housekeeping, front office and F&B bundle",
      my: "အခန်းထိန်းသိမ်းမှု၊ ဧည့်ကြိုဌာနနှင့် အစားအသောက် ဝန်ဆောင်မှု ပေါင်းစည်းသင်တန်း",
    },
    category: "operations",
    summary: {
      en: "A combined program covering the three core hotel departments students are most likely to enter: housekeeping, front office and food & beverage service.",
      my: "ကျောင်းသားများ အများဆုံး ဝင်ရောက်နိုင်သည့် ဟိုတယ်ဌာန သုံးခုဖြစ်သော အခန်းထိန်းသိမ်းမှု၊ ဧည့်ကြိုဌာနနှင့် အစားအသောက် ဝန်ဆောင်မှုကို ပေါင်းစပ်ထားသော သင်တန်း။",
    },
    description: {
      en: "This program gives students a broad foundation in hotel operations. It covers room standards and cleaning sequences, front desk communication and guest service, and the service sequence of a hotel restaurant. It is suitable for students who want flexibility across departments.",
      my: "ဤသင်တန်းသည် ကျောင်းသားများအတွက် ဟိုတယ်လုပ်ငန်း အခြေခံကျယ်ပြန့်သော အခြေခံအုတ်မြစ်ကို ပေးပါသည်။ အခန်းစံနှုန်းများနှင့် သန့်ရှင်းရေးအစီအစဉ်များ၊ ဧည့်ကြိုဌာန ဆက်သွယ်မှုနှင့် ဧည့်သည်ဝန်ဆောင်မှု၊ ဟိုတယ်စားသောက်ဆိုင် ဝန်ဆောင်မှု အစီအစဉ်တို့ကို ဖုံးလွှမ်းထားပါသည်။ ဌာနများအကြား ပြောင်းလဲလုပ်ကိုင်လိုသူများအတွက် သင့်တော်ပါသည်။",
    },
    duration: { en: "3 months", my: "၃ လ" },
    schedule: {
      en: "Monday to Friday",
      my: "တနင်္လာမှ သောကြာ",
    },
    time: {
      en: "9:00 AM – 12:00 PM",
      my: "နံနက် ၉:၀၀ – နေ့လယ် ၁၂:၀၀",
    },
    startDate: { en: "Announced on News & Events", my: "သတင်းနှင့် ဖြစ်ရပ်များတွင် ကြေညာမည်" },
    batch: { en: "Next batch", my: "လာမည့်အသုတ်" },
    fee: { en: "800,000 MMK", my: "၈၀၀,၀၀၀ ကျပ်" },
    feeAmount: 800000,
    objectives: [
      {
        en: "Understand the roles and standards of core hotel departments.",
        my: "ဟိုတယ်၏ အဓိကဌာနများ၏ ရာထူးများနှင့် စံနှုန်းများကို နားလည်ရန်။",
      },
      {
        en: "Clean and prepare a guest room to a professional standard.",
        my: "ဧည့်သည်အခန်းကို ပရော်ဖက်ရှင်နယ် စံနှုန်းအတိုင်း သန့်ရှင်းပြင်ဆင်နိုင်ရန်။",
      },
      {
        en: "Handle front desk communication and guest requests.",
        my: "ဧည့်ကြိုဌာန ဆက်သွယ်မှုနှင့် ဧည့်သည်တောင်းဆိုမှုများကို ကိုင်တွယ်နိုင်ရန်။",
      },
      {
        en: "Deliver food and beverage service in a hotel restaurant.",
        my: "ဟိုတယ်စားသောက်ဆိုင်တွင် အစားအသောက်နှင့် သောက်ရေသန့် ဝန်ဆောင်မှု ပေးနိုင်ရန်။",
      },
      {
        en: "Work professionally within a hotel service team.",
        my: "ဟိုတယ် ဝန်ဆောင်မှုအဖွဲ့အတွင်း ပရော်ဖက်ရှင်နယ်စွာ လုပ်ဆောင်နိုင်ရန်။",
      },
    ],
    curriculum: [
      {
        title: {
          en: "Module 1 · Housekeeping operation",
          my: "Module 1 · အခန်းထိန်းသိမ်းမှု လုပ်ငန်း",
        },
        topics: [
          {
            en: "Department roles and hotel standards",
            my: "ဌာနရာထူးများနှင့် ဟိုတယ်စံနှုန်းများ",
          },
          {
            en: "Guest room types, cleaning sequence and inspection",
            my: "ဧည့်သည်အခန်း အမျိုးအစားများ၊ သန့်ရှင်းရေးအစီအစဉ်နှင့် စစ်ဆေးမှု",
          },
          {
            en: "Cleaning chemicals, equipment and safety",
            my: "သန့်ရှင်းရေး ဓာတုပစ္စည်းများ၊ ကိရိယာများနှင့် ဘေးကင်းရေး",
          },
        ],
      },
      {
        title: {
          en: "Module 2 · Front office operation",
          my: "Module 2 · ဧည့်ကြိုဌာန လုပ်ငန်း",
        },
        topics: [
          {
            en: "Reservations, check-in and check-out",
            my: "ကြိုတင်မှာယူမှု၊ ဝင်ရောက်မှုနှင့် ထွက်ခွာမှု",
          },
          {
            en: "Guest communication and telephone etiquette",
            my: "ဧည့်သည်ဆက်သွယ်မှုနှင့် တယ်လီဖုန်း အပြုအမူ",
          },
          {
            en: "Handling requests, complaints and handover",
            my: "တောင်းဆိုမှု၊ တိုင်ကြားချက် ကိုင်တွယ်မှုနှင့် တာဝန်လွှဲပြောင်းမှု",
          },
        ],
      },
      {
        title: {
          en: "Module 3 · F&B service",
          my: "Module 3 · အစားအသောက် ဝန်ဆောင်မှု",
        },
        topics: [
          {
            en: "Restaurant setup and service sequence",
            my: "စားသောက်ဆိုင် ပြင်ဆင်မှုနှင့် ဝန်ဆောင်မှု အစီအစဉ်",
          },
          {
            en: "Order taking, serving and clearing",
            my: "အော်ဒါယူမှု၊ ဝန်ဆောင်မှုပေးမှုနှင့် ရှင်းလင်းမှု",
          },
          {
            en: "Food hygiene and guest etiquette",
            my: "အစားအသောက် သန့်ရှင်းရေးနှင့် ဧည့်သည် အပြုအမူ",
          },
        ],
      },
      {
        title: {
          en: "Module 4 · Professional practice",
          my: "Module 4 · ပရော်ဖက်ရှင်နယ် လေ့ကျင့်မှု",
        },
        topics: [
          {
            en: "Grooming and workplace communication",
            my: "ကိုယ်ပိုင်အသွင်အပြင်နှင့် အလုပ်ခွင်ဆက်သွယ်မှု",
          },
          {
            en: "Teamwork and shift handover",
            my: "အဖွဲ့လိုက်လုပ်ဆောင်မှုနှင့် အလှည့်ကျ တာဝန်လွှဲပြောင်းမှု",
          },
          {
            en: "Interview and CV preparation",
            my: "အင်တာဗျူးနှင့် CV ပြင်ဆင်မှု",
          },
        ],
      },
    ],
    requirements: [
      {
        en: "Interest in a career in hotel operations.",
        my: "ဟိုတယ်လုပ်ငန်း အသက်မွေးဝမ်းကျောင်းကို စိတ်ဝင်စားမှု ရှိရန်။",
      },
      {
        en: "Willingness to learn across different departments.",
        my: "ဌာနအမျိုးမျိုးတွင် သင်ယူရန် ဆန္ဒရှိရန်။",
      },
      {
        en: "Regular attendance for the full three-month program.",
        my: "သုံးလကြာ သင်တန်းတစ်ခုလုံးကို ပုံမှန် တက်ရောက်နိုင်ရန်။",
      },
    ],
    trainingMethod: [
      {
        en: "Department-based theory and demonstration.",
        my: "ဌာနအလိုက် သီအိုရီနှင့် သရုပ်ပြမှု။",
      },
      {
        en: "Practical tasks in room, front office and restaurant settings.",
        my: "အခန်း၊ ဧည့်ကြိုဌာနနှင့် စားသောက်ဆိုင် ပတ်ဝန်းကျင်တွင် လက်တွေ့လုပ်ငန်းများ။",
      },
      {
        en: "Feedback and assessment against hotel service standards.",
        my: "ဟိုတယ်ဝန်ဆောင်မှု စံနှုန်းများနှင့် နှိုင်းယှဉ် အကြံပြုချက်နှင့် အကဲဖြတ်မှု။",
      },
    ],
  },
  {
    slug: "galley-utility-operation",
    title: {
      en: "Galley Utility Operation",
      my: "မီးဖိုချောင် အထောက်ကူ လုပ်ငန်း",
    },
    subtitle: {
      en: "Kitchen support and hygiene specialist",
      my: "မီးဖိုချောင် အထောက်ကူနှင့် သန့်ရှင်းရေး ကျွမ်းကျင်သူ",
    },
    category: "maritime",
    summary: {
      en: "Specialist training for cruise ship galley support work, including dishwashing procedures, sanitation, waste handling and chemical safety.",
      my: "ခရုဇ်သင်္ဘော မီးဖိုချောင် အထောက်ကူလုပ်ငန်းအတွက် သီးခြားသင်တန်း။ ပန်းကန်ဆေးကြောမှု၊ ပိုးသတ်မှု၊ အမှိုက်ကိုင်တွယ်မှုနှင့် ဓာတုပစ္စည်း ဘေးကင်းရေး ပါဝင်ပါသည်။",
    },
    description: {
      en: "This course prepares students for galley utility and kitchen support roles on cruise ships and in large hotels. It emphasises cleaning procedures, sanitation, waste segregation, chemical handling and the routine standards that keep a professional kitchen safe.",
      my: "ဤသင်တန်းသည် ခရုဇ်သင်္ဘောနှင့် ဟိုတယ်ကြီးများရှိ မီးဖိုချောင် အထောက်ကူနှင့် မီးဖိုချောင် ပံ့ပိုးမှု ရာထူးများအတွက် ကျောင်းသားများကို ပြင်ဆင်ပေးပါသည်။ သန့်ရှင်းရေး လုပ်ထုံးလုပ်နည်းများ၊ ပိုးသတ်မှု၊ အမှိုက်ခွဲခြားမှု၊ ဓာတုပစ္စည်း ကိုင်တွယ်မှုနှင့် ပရော်ဖက်ရှင်နယ် မီးဖိုချောင်ကို ဘေးကင်းစေသော နေ့စဉ်စံနှုန်းများကို အလေးထား သင်ကြားပါသည်။",
    },
    duration: { en: "6 weeks", my: "၆ ပတ်" },
    schedule: { en: "Wednesday and Thursday", my: "ဗုဒ္ဓဟူး၊ ကြာသပတေး" },
    time: {
      en: "9:00 AM – 12:00 PM",
      my: "နံနက် ၉:၀၀ – နေ့လယ် ၁၂:၀၀",
    },
    startDate: { en: "Announced on News & Events", my: "သတင်းနှင့် ဖြစ်ရပ်များတွင် ကြေညာမည်" },
    batch: { en: "Next batch", my: "လာမည့်အသုတ်" },
    fee: { en: "300,000 MMK", my: "၃၀၀,၀၀၀ ကျပ်" },
    feeAmount: 300000,
    objectives: [
      {
        en: "Follow correct dishwashing and pot washing procedures.",
        my: "မှန်ကန်သော ပန်းကန်နှင့် အိုးခွက် ဆေးကြောမှု လုပ်ထုံးလုပ်နည်းများကို လိုက်နာနိုင်ရန်။",
      },
      {
        en: "Clean and sanitise galley areas to a professional standard.",
        my: "မီးဖိုချောင် နေရာများကို ပရော်ဖက်ရှင်နယ် စံနှုန်းအတိုင်း သန့်ရှင်းပြီး ပိုးသတ်နိုင်ရန်။",
      },
      {
        en: "Segregate waste and handle cleaning chemicals safely.",
        my: "အမှိုက်များကို ခွဲခြားပြီး သန့်ရှင်းရေး ဓာတုပစ္စည်းများကို ဘေးကင်းစွာ ကိုင်တွယ်နိုင်ရန်။",
      },
      {
        en: "Understand USPH and HACCP awareness in a galley setting.",
        my: "မီးဖိုချောင် ပတ်ဝန်းကျင်ရှိ USPH နှင့် HACCP အသိပညာကို နားလည်ရန်။",
      },
      {
        en: "Store equipment and supplies correctly.",
        my: "ကိရိယာနှင့် ပစ္စည်းများကို မှန်ကန်စွာ သိုလှောင်နိုင်ရန်။",
      },
    ],
    curriculum: [
      {
        title: {
          en: "Module 1 · Galley departments & hygiene",
          my: "Module 1 · မီးဖိုချောင် ဌာနများနှင့် သန့်ရှင်းရေး",
        },
        topics: [
          {
            en: "Galley layout, sections and support roles",
            my: "မီးဖိုချောင် ဖွဲ့စည်းမှု၊ ဌာနများနှင့် အထောက်ကူ ရာထူးများ",
          },
          {
            en: "Personal hygiene and handwashing",
            my: "တစ်ကိုယ်ရေသန့်ရှင်းမှုနှင့် လက်ဆေးမှု",
          },
          {
            en: "Cleaning schedules and inspection",
            my: "သန့်ရှင်းရေး အချိန်ဇယားများနှင့် စစ်ဆေးမှု",
          },
        ],
      },
      {
        title: {
          en: "Module 2 · Dishwashing & sanitation",
          my: "Module 2 · ပန်းကန်ဆေးကြောမှုနှင့် ပိုးသတ်မှု",
        },
        topics: [
          {
            en: "Three-compartment sink and machine washing",
            my: "သုံးခန်း ပန်းကန်ဆေးစင်နှင့် စက်ဖြင့် ဆေးကြောမှု",
          },
          {
            en: "Drying, storage and cross-contamination prevention",
            my: "အခြောက်ခံမှု၊ သိုလှောင်မှုနှင့် ကူးစက်မှု ကာကွယ်ခြင်း",
          },
          {
            en: "Sanitiser use and concentration awareness",
            my: "ပိုးသတ်ဆေး အသုံးပြုမှုနှင့် ပြင်းအား အသိပညာ",
          },
        ],
      },
      {
        title: {
          en: "Module 3 · Waste & chemical safety",
          my: "Module 3 · အမှိုက်နှင့် ဓာတုပစ္စည်း ဘေးကင်းရေး",
        },
        topics: [
          {
            en: "Waste segregation and collection",
            my: "အမှိုက် ခွဲခြားမှုနှင့် ကောက်ခံမှု",
          },
          {
            en: "Chemical labels, SDS and safe dilution",
            my: "ဓာတုပစ္စည်း အညွှန်း၊ SDS နှင့် ဘေးကင်းစွာ ရောစပ်မှု",
          },
          {
            en: "Equipment handling and storage",
            my: "ကိရိယာ ကိုင်တွယ်မှုနှင့် သိုလှောင်မှု",
          },
        ],
      },
      {
        title: {
          en: "Module 4 · International standards",
          my: "Module 4 · နိုင်ငံတကာ စံနှုန်းများ",
        },
        topics: [
          {
            en: "USPH and HACCP awareness",
            my: "USPH နှင့် HACCP အသိပညာ",
          },
          {
            en: "Galley inspection readiness",
            my: "မီးဖိုချောင် စစ်ဆေးမှုအတွက် အသင့်ပြင်ဆင်မှု",
          },
          {
            en: "Professional conduct on board",
            my: "သင်္ဘောပေါ် ပရော်ဖက်ရှင်နယ် အပြုအမူ",
          },
        ],
      },
    ],
    requirements: [
      {
        en: "Interest in kitchen support or cruise ship galley work.",
        my: "မီးဖိုချောင် အထောက်ကူ သို့မဟုတ် ခရုဇ်သင်္ဘော မီးဖိုချောင်လုပ်ငန်းကို စိတ်ဝင်စားမှု ရှိရန်။",
      },
      {
        en: "Willingness to follow strict hygiene and safety procedures.",
        my: "တင်းကျပ်သော သန့်ရှင်းရေးနှင့် ဘေးကင်းရေး လုပ်ထုံးလုပ်နည်းများကို လိုက်နာရန် ဆန္ဒရှိရန်။",
      },
      {
        en: "Regular attendance for practical sessions.",
        my: "လက်တွေ့သင်ခန်းစာများကို ပုံမှန် တက်ရောက်နိုင်ရန်။",
      },
    ],
    trainingMethod: [
      {
        en: "Step-by-step demonstration of cleaning procedures.",
        my: "သန့်ရှင်းရေး လုပ်ထုံးလုပ်နည်းများကို အဆင့်ဆင့် သရုပ်ပြခြင်း။",
      },
      {
        en: "Practical cleaning and sanitation exercises.",
        my: "လက်တွေ့ သန့်ရှင်းရေးနှင့် ပိုးသတ်မှု လေ့ကျင့်ခန်းများ။",
      },
      {
        en: "Safety checks and feedback.",
        my: "ဘေးကင်းရေး စစ်ဆေးမှုများနှင့် အကြံပြုချက်များ။",
      },
    ],
  },
  ...additionalCourses,
];

export const courseCategories: {
  value: CourseCategory | "all";
  key: TranslationKey;
}[] = [
    { value: "all", key: "courses.filter.all" },
    { value: "hospitality", key: "courses.filter.hospitality" },
    { value: "culinary", key: "courses.filter.culinary" },
    { value: "maritime", key: "courses.filter.maritime" },
    { value: "operations", key: "courses.filter.operations" },
  ];

export function getCourse(slug: string) {
  return courses.find((course) => course.slug === slug);
}

export function getFeaturedCourses(limit = 3) {
  const featured = courses.filter((course) => course.featured);
  return featured.length >= limit ? featured.slice(0, limit) : courses.slice(0, limit);
}
