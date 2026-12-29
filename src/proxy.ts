import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { verifyJwt, getSessionCookieName } from "@/lib/auth";

const COOKIE_NAME = getSessionCookieName();

export async function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;

    // ── Admin guard (not /admin/login itself) ───────────────────────────
    if (pathname.startsWith("/admin") && !pathname.startsWith("/admin/login")) {
        const token = request.cookies.get(COOKIE_NAME)?.value;

        if (!token) {
            return NextResponse.redirect(new URL("/admin/login", request.url));
        }

        // Verify JWT integrity (any tampering = reject)
        const payload = await verifyJwt(token);
        if (!payload) {
            const response = NextResponse.redirect(new URL("/admin/login", request.url));
            // Clear the invalid/expired cookie
            response.cookies.set(COOKIE_NAME, "", { maxAge: 0, path: "/" });
            return response;
        }

        // Inject user context into headers for server components
        const requestHeaders = new Headers(request.headers);
        requestHeaders.set("x-user-id", payload.sub);
        requestHeaders.set("x-user-role", payload.role);
        requestHeaders.set("x-username", payload.username);
        requestHeaders.set("x-display-name", payload.displayName);

        return NextResponse.next({ request: { headers: requestHeaders } });
    }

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
