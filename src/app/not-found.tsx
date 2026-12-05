import Link from "next/link";
import { SiteShell } from "@/components/site/shell";

export default function NotFound() {
  return (
    <SiteShell>
      <div className="bg-paper">
        <div className="container-site flex min-h-[55vh] flex-col items-start justify-center py-20">
          <p className="eyebrow">404</p>
          <h1 className="mt-4 font-display text-4xl text-navy-900 sm:text-5xl">
            Page not found
          </h1>
          <p className="mt-2 text-lg text-charcoal/60">စာမျက်နှာ မတွေ့ပါ</p>
          <p className="mt-4 max-w-lg leading-relaxed text-charcoal/70">
            The page you are looking for does not exist or has moved. You can
            return to the homepage or explore our courses.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/" className="btn btn-navy">
              Back to homepage
            </Link>
            <Link href="/courses" className="btn btn-outline">
              View courses
            </Link>
          </div>
        </div>
      </div>
    </SiteShell>
  );
}
