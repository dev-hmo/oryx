import type { Metadata } from "next";
import { StoriesView } from "@/components/views/stories-view";

export const metadata: Metadata = {
  title: "Student Stories",
  description:
    "Verified ORYX student stories are published here with permission. No testimonials are currently published.",
  alternates: { canonical: "/student-stories" },
};

export default function StudentStoriesPage() {
  return <StoriesView />;
}
