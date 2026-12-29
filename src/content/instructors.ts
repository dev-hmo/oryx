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
      en: "Supervision & Management Trainer",
      my: "Supervision & Management Trainer",
    },
    credentials: [
      "ASEAN In-Company Trainer (Luxdev)",
      "Master Trainer (Swisscontact)",
      "Chief Assessor (NSSA)",
    ],
    photo: "/instructors/sirkaizar.png",
    profileStatus: "confirmed",
  },
  {
    slug: "sir-kyaw-zaw-yu",
    name: "Sir Kyaw Zaw Yu",
    role: {
      en: "Head Of English Instructor",
      my: "Head of English Instructor",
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
    slug: "aung-myo-htoo",
    name: "Sir Aung Myo Htoo",
    role: {
      en: "Housekeeping Trainer & Founder",
      my: "Housekeeping Trainer & Founder"
    },
    credentials: [
      "Certified Hospitality Training - NSSA Assessor",
      "In Company Trainer CVT",
      "HCTA Assessor",
      "Luxembourg ICT",
      "UMFCCI Human resources Diploma",
      "AHLEI Hotel management",
      "MACQUARIE Human resources",
      "ASEAN National Trainer – NT- 0827 –HK-30 License"
    ],
    photo: "/instructors/aungmyohtoo.png",
    profileStatus: "confirmed",
  },
  {
    slug: "tr-su-yin-aye",
    name: "Tr. Su Yin Aye",
    role: {
      en: "Housekeeping Trainer & Co-Founder",
      my: "Housekeeping Trainer & Co-Founder",
    },
    credentials: [
      "CVT Training School In Company Trainer Course",
      "Swiss contact Hospitality Instructors Course",
      "Assessors of HCTA",
      "OSC Hospital Housekeeping Trainer",
      "Victoria Hospital Housekeeping Trainer",
      "Taunggyi Pun Hlaing Hospital Trainer",
      "Taunggyi Myat Taw Win Hospital Trainer",
      "Areca Hotel – Housekeeping Trainer",
      "Global Choice Hospitality Cruise ship Training school – Housekeeping Trainer",
      "Yamethin Kaung Myat Thu Kha Hospital Trainer",
      "Mandalay Royal Rose Hospital Trainer",
      "Albergo Hospitality & Vocational Training Center – Housekeeping Trainer"
    ],
    photo: "/instructors/suyinaye.png",
    profileStatus: "confirmed",
  },
  {
    slug: "thaw-zin-maung-maung",
    name: "Sir Thaw Zin Maung Maung",
    role: {
      en: "Center Advisor & Galley Utility Trainer",
      my: "Center Advisor & Galley Utility Trainer"
    },
    credentials: [
      "Global Choice Hospitality and Cruise Ship Job Training - Instructor(Housekeeping)",
      "Rose Garden Hotel(International) - Executive Housekeeper",
      "Royal Nay Pyi Taw Hotel(Local) - Operation Manager",
      "Sedona Hotel Yangon(International) - Executive Housekeeper",
      "Budock Vean Hotel(International) - Management Trainee",
      "Inya Lake Hotel(International) - Executive Housekeeper",
      "Hotel Mandalay(Local) - Room Division Manager",
      "Inle Lake View Resort(Local) - Housekeeping Manager",
      "The Conqueror Resort(Local) - Hotel Manager",
      "Mina A Salam(International) - Room Attendant"
    ],
    photo: "/instructors/sirthawzin.png",
    profileStatus: "confirmed",
  },
  {
    slug: "aung-kyaw-thu",
    name: "Sir Aung Kyaw Thu",
    role: {
      en: "Food & Beverage Service Trainer",
      my: "Food & Beverage Service Trainer"
    },
    credentials: [],
    photo: "/instructors/manprofileplaceholder.jpg",
    profileStatus: "confirmed",
  },
  {
    slug: "nay-toe",
    name: "Sir Nay Toe",
    role: {
      en: "Thailand Language Instructor",
      my: "Thailand Language Instructor"
    },
    credentials: [],
    photo: "/instructors/manprofileplaceholder.jpg",
    profileStatus: "confirmed",
  },
  {
    slug: "moh-moh-zaw-htun",
    name: "Tr. Moh Moh Zaw Htun",
    role: {
      en: "German Language Instructor",
      my: "German Language Instructor"
    },
    credentials: [
      "BA (German) – Yangon University of Foreign Languages (2004)",
      "Licensed Tour Guide (English & German)",
      "Deutsch Lehren Lernen (DLL-Einheiten) – Goethe-Institut",
      "DLL Unit 6 (Curriculare Vorgaben und Unterrichtsplanung) – Goethe-Institut Hanoi",
      "Teaching Knowledge Test (TKT) – Cambridge University"
    ],
    photo: "/instructors/womenprofileplaceholder.jpg",
    profileStatus: "confirmed",
  },
];

export const confirmedInstructors = instructors.filter(
  (instructor) => instructor.profileStatus === "confirmed"
);

export const pendingInstructors = instructors.filter(
  (instructor) => instructor.profileStatus === "pending"
);
