import type { Metadata } from "next";
import { CampusView } from "@/components/views/campus-view";

export const metadata: Metadata = {
  title: "Campus & Facilities",
  description:
    "Visit ORYX Hospitality & Cruise Ship Training Center at Asia Plaza, Kyauktada Township, Yangon, Myanmar.",
  alternates: { canonical: "/campus" },
};

export default function CampusPage() {
  return <CampusView />;
}
