import type { MetadataRoute } from "next";
import { courses } from "@/content/courses";
import { LOCALES } from "@/lib/i18n/config";
import { absoluteUrl, CONTENT_UPDATED, languageAlternates } from "@/lib/seo/config";

const staticRoutes: { path: string; priority: number; changeFrequency: "weekly" | "monthly" }[] = [
  { path: "/", priority: 1, changeFrequency: "weekly" },
  { path: "/about", priority: 0.8, changeFrequency: "monthly" },
  { path: "/courses", priority: 0.9, changeFrequency: "weekly" },
  { path: "/admission", priority: 0.9, changeFrequency: "monthly" },
  { path: "/instructors", priority: 0.6, changeFrequency: "monthly" },
  { path: "/campus", priority: 0.7, changeFrequency: "monthly" },
  { path: "/student-stories", priority: 0.5, changeFrequency: "monthly" },
  { path: "/news", priority: 0.6, changeFrequency: "weekly" },
  { path: "/contact", priority: 0.8, changeFrequency: "monthly" },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = CONTENT_UPDATED;
  const entries: MetadataRoute.Sitemap = [];

  for (const route of staticRoutes) {
    for (const locale of LOCALES) {
      entries.push({
        url: absoluteUrl(locale, route.path),
        lastModified,
        changeFrequency: route.changeFrequency,
        priority: route.priority,
        alternates: { languages: languageAlternates(route.path) },
      });
    }
  }

  for (const course of courses) {
    const path = `/courses/${course.slug}`;
    for (const locale of LOCALES) {
      entries.push({
        url: absoluteUrl(locale, path),
        lastModified,
        changeFrequency: "monthly",
        priority: 0.75,
        alternates: { languages: languageAlternates(path) },
      });
    }
  }

  return entries;
}
