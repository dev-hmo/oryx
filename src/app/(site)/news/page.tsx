import type { Metadata } from "next";
import { NewsView } from "@/components/views/news-view";

export const metadata: Metadata = {
  title: "News & Events",
  description:
    "Announcements and upcoming course batches at ORYX Hospitality & Cruise Ship Training Center. Confirmed dates are published here.",
  alternates: { canonical: "/news" },
};

export default function NewsPage() {
  return <NewsView />;
}
