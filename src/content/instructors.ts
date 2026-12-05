import type { LocalizedText } from "@/lib/i18n/config";

export type Instructor = {
  slug: string;
  name: string;
  role: LocalizedText | null;
  /** Qualifications are listed exactly as supplied by the training center. */
  credentials: string[];
  photo: string;
  /** "pending" means the name/photo is supplied but the biography is still being confirmed. */
  profileStatus: "confirmed" | "pending";
};

export const instructors: Instructor[] = [
  {
    slug: "sir-kaizar",
    name: "Sir Kaizar",
    role: {
      en: "Advisor & Expert Trainer",
      my: "အကြံပေးနှင့် ကျွမ်းကျင်ဆရာ",
    },
    credentials: [
      "ASEAN In-Company Trainer (Luxdev)",
      "Master Trainer (Swisscontact)",
      "Chief Assessor (NSSA)",
    ],
    photo: "/instructors/sir-kaizar.png",
    profileStatus: "confirmed",
  },
  {
    slug: "sir-kyaw-zaw-yu",
    name: "Sir Kyaw Zaw Yu",
    role: {
      en: "Faculty",
      my: "ဆရာ",
    },
    credentials: [
      "Diploma in Business English (ION, LJK)",
      "Diploma in English for Communication Skills (YUFL)",
      "Licensed English Tour Guide",
    ],
    photo: "/instructors/kyaw-zaw-yu.webp",
    profileStatus: "confirmed",
  },
  {
    slug: "tr-su-yin-aye",
    name: "Tr. Su Yin Aye",
    role: null,
    credentials: [],
    photo: "/instructors/su-yin-aye.png",
    profileStatus: "pending",
  },
  {
    slug: "myo-htoo",
    name: "Myo Htoo",
    role: null,
    credentials: [],
    photo: "/instructors/myo-htoo.png",
    profileStatus: "pending",
  },
];

export const confirmedInstructors = instructors.filter(
  (instructor) => instructor.profileStatus === "confirmed"
);

export const pendingInstructors = instructors.filter(
  (instructor) => instructor.profileStatus === "pending"
);
