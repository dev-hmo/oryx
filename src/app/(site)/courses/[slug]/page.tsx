import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CourseDetailView } from "@/components/views/course-detail-view";
import { courses, getCourse } from "@/content/courses";

export function generateStaticParams() {
  return courses.map((course) => ({ slug: course.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const course = getCourse(slug);

  if (!course) {
    return { title: "Course not found" };
  }

  return {
    title: course.title.en,
    description: course.summary.en,
    alternates: { canonical: `/courses/${course.slug}` },
    openGraph: {
      title: `${course.title.en} | ORYX Training Center`,
      description: course.summary.en,
      type: "article",
    },
  };
}

export default async function CourseDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const course = getCourse(slug);

  if (!course) notFound();

  return <CourseDetailView course={course} />;
}
