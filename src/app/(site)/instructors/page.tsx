import type { Metadata } from "next";
import { InstructorsView } from "@/components/views/instructors-view";

export const metadata: Metadata = {
  title: "Instructors",
  description:
    "ORYX faculty areas: culinary arts, food & beverage service, housekeeping, front office and cruise ship operations. Verified instructor profiles are published only after confirmation.",
  alternates: { canonical: "/instructors" },
};

export default function InstructorsPage() {
  return <InstructorsView />;
}
