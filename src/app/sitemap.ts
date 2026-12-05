import type { MetadataRoute } from "next";
import { courses } from "@/content/courses";

const baseUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://oryx-training-center.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    { path: "/", priority: 1 },
    { path: "/about", priority: 0.8 },
    { path: "/courses", priority: 0.9 },
    { path: "/instructors", priority: 0.6 },
    { path: "/campus", priority: 0.6 },
    { path: "/student-stories", priority: 0.5 },
    { path: "/news", priority: 0.6 },
    { path: "/contact", priority: 0.8 },
    { path: "/admission", priority: 0.9 },
  ];

  return [
    ...staticRoutes.map((route) => ({
      url: `${baseUrl}${route.path}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: route.priority,
    })),
    ...courses.map((course) => ({
      url: `${baseUrl}/courses/${course.slug}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
