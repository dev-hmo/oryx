import type { Metadata } from "next";
import { AdmissionView } from "@/components/views/admission-view";
import { courses } from "@/content/courses";

export const metadata: Metadata = {
  title: "Admission Inquiry",
  description:
    "Apply for admission to ORYX Hospitality & Cruise Ship Training Center. Send an inquiry about course dates, fees, requirements and available seats.",
  alternates: { canonical: "/admission" },
};

export default async function AdmissionPage({
  searchParams,
}: {
  searchParams: Promise<{ course?: string }>;
}) {
  const { course } = await searchParams;
  const defaultCourse =
    course && courses.some((item) => item.slug === course) ? course : "";

  return <AdmissionView defaultCourse={defaultCourse} />;
}
