import type { Metadata } from "next";
import { AboutView } from "@/components/views/about-view";

export const metadata: Metadata = {
  title: "About ORYX",
  description:
    "Learn about ORYX Hospitality & Cruise Ship Training Center in Yangon, our vision, mission, values and practical training approach.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return <AboutView />;
}
