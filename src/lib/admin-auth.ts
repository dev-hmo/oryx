import { verifyJwt, getSessionCookieName } from "@/lib/auth";
import type { JwtPayload } from "@/lib/schemas";

const COOKIE_NAME = getSessionCookieName();

/**
 * Reads and verifies the admin session cookie on API routes.
 * The proxy only guards `/admin/*` pages, so API handlers must verify
 * the session themselves before returning private data.
 */
export async function getAdminFromRequest(
    request: Request
): Promise<JwtPayload | null> {
    const cookie = request.headers.get("cookie");
    const token = cookie
        ?.split("; ")
        .find((row) => row.startsWith(`${COOKIE_NAME}=`))
        ?.split("=")[1];

    if (!token) return null;
    return verifyJwt(decodeURIComponent(token));
}
