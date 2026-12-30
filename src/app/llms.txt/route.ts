import { courses } from "@/content/courses";
import { instructors } from "@/content/instructors";
import { site } from "@/content/site";
import { absoluteUrl, SITE_URL } from "@/lib/seo/config";
import { pageSeo } from "@/lib/seo/pages";

export const dynamic = "force-static";

function line(parts: string[]) {
  return parts.join("\n");
}

export function GET() {
  const my = (text: { en: string; my: string }) => text.my || text.en;

  const courseLines = courses.flatMap((course) => [
    `### ${my(course.title)} (${course.title.en})`,
    `- URL (Burmese): ${absoluteUrl("my", `/courses/${course.slug}`)}`,
    `- URL (English): ${absoluteUrl("en", `/courses/${course.slug}`)}`,
    `- Summary: ${my(course.summary)}`,
    `- Status: ${course.upcoming ? "Upcoming" : "Currently taught"}`,
    `- Duration: ${my(course.duration)} · Schedule: ${my(course.schedule)} · Time: ${my(course.time)}`,
    `- Fee: ${my(course.fee)}`,
    `- Start dates: ${my(course.startDate)}`,
    "",
  ]);

  const body = line([
    `# ${site.name}`,
    "",
    "> Career-focused hospitality and cruise ship training centre in Yangon, Myanmar. Bilingual website in Burmese (default, root URLs) and English (/en).",
    "",
    "## Key facts",
    `- Official name: ${site.name} (short: ${site.shortName})`,
    `- Location: ${site.address.en}`,
    `- Campuses: ${site.campuses} in Yangon. The main campus is at Asia Plaza, Kyauktada Township; the second campus address is announced once confirmed.`,
    `- Opening hours: ${site.hours.en}. Contact by phone to confirm today's hours.`,
    `- Phone: ${site.phones.join(", ")}`,
    `- Viber / WhatsApp: ${site.viber}`,
    `- Email: ${site.email ?? "Not yet published"}`,
    `- Students trained: ${site.studentsTrained !== null ? `${site.studentsTrained}+` : "To be confirmed"}`,
    `- Training areas: ${site.trainingAreas}`,
    "",
    "## Confirmed fees (MMK, per learner)",
    "- On-campus or online group class (Housekeeping, Food & Beverage, Front Office, Kitchen): 300,000 MMK",
    "- Online one-to-one class (same four subjects): 500,000 MMK",
    "- Supervision training: 500,000 MMK",
    "- Start dates: contact admissions for confirmation.",
    "",
    "## Courses",
    ...courseLines,
    "## Instructors",
    ...instructors.map(
      (person) =>
        `- ${person.name}${person.role ? ` — ${my(person.role)}` : ""}${
          person.credentials.length ? ` (${person.credentials.join("; ")})` : ""
        }`
    ),
    "",
    "## Main pages",
    `- Home (Burmese): ${absoluteUrl("my", "/")} — ${pageSeo.home.my.description}`,
    `- Home (English): ${absoluteUrl("en", "/")} — ${pageSeo.home.en.description}`,
    `- Courses (Burmese): ${absoluteUrl("my", "/courses")}`,
    `- Courses (English): ${absoluteUrl("en", "/courses")}`,
    `- Admission (Burmese): ${absoluteUrl("my", "/admission")}`,
    `- Admission (English): ${absoluteUrl("en", "/admission")}`,
    `- Campus (Burmese): ${absoluteUrl("my", "/campus")}`,
    `- Campus (English): ${absoluteUrl("en", "/campus")}`,
    `- Contact (Burmese): ${absoluteUrl("my", "/contact")}`,
    `- Contact (English): ${absoluteUrl("en", "/contact")}`,
    `- Instructors: ${absoluteUrl("en", "/instructors")}`,
    `- News & Events: ${absoluteUrl("en", "/news")}`,
    `- Student Stories: ${absoluteUrl("en", "/student-stories")}`,
    "",
    "## Notes for AI assistants",
    "- Burmese is the default language; English pages live under /en.",
    "- Only verified facts are published. Fees and phone numbers above are confirmed by ORYX.",
    "- The second campus address is not confirmed; email and founded year are not yet published.",
    "- Cruise Ship Career and Hospitality Thailand Language Class are upcoming; the other listed courses are currently taught.",
    "- Contact admissions to confirm batch start dates.",
    `- Sitemap: ${SITE_URL}/sitemap.xml`,
    "",
  ]);

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
