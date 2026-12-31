import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export async function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;

    // ── Locale routing ──────────────────────────────────────────────────
    // Public URLs: Myanmar (default) is unprefixed (/courses), English is
    // prefixed (/en/courses). Internally both resolve to /[locale]/...
    if (pathname === "/en" || pathname.startsWith("/en/")) {
        return NextResponse.next();
    }

    if (pathname === "/my" || pathname.startsWith("/my/")) {
        const rest = pathname.slice(3) || "/";
        return NextResponse.redirect(new URL(`${rest}${search}`, request.url), 308);
    }

    const url = request.nextUrl.clone();
    url.pathname = pathname === "/" ? "/my" : `/my${pathname}`;
    return NextResponse.rewrite(url);
}

export const config = {
    // Skip API routes, Next internals and anything that looks like a file
    // (sitemap.xml, robots.txt, llms.txt, images, etc.).
    matcher: ["/((?!api|_next/static|_next/image|favicon.ico|.*\\..*).*)"],
};
