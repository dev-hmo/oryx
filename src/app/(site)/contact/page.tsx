import type { Metadata } from "next";
import { ContactView } from "@/components/views/contact-view";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact ORYX Hospitality & Cruise Ship Training Center in Yangon. Phone 09 777 379 000 or 09 777 118 720, Viber/WhatsApp +959 421 139 022.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return <ContactView />;
}
