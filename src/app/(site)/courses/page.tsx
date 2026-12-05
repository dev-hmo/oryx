import type { Metadata } from "next";
import { CoursesView } from "@/components/views/courses-view";

export const metadata: Metadata = {
  title: "Courses",
  description:
    "Explore hospitality and cruise ship training programs at ORYX: food & beverage service, culinary production, cruise ship careers, hotel operations, housekeeping and galley utility.",
  alternates: { canonical: "/courses" },
};

export default function CoursesPage() {
  return <CoursesView />;
}
