import type { Locale } from "./config";

export const DEFAULT_LOCALE: Locale = "my";

/**
 * Build the public URL for a logical site path in the given locale.
 * Myanmar (default) lives at the root, English lives under /en.
 */
export function localePath(locale: Locale, path: string): string {
  if (!path || !path.startsWith("/")) return path;
  if (path.startsWith("/admin")) return path;
  if (
    path === "/en" ||
    path.startsWith("/en/") ||
    path.startsWith("/en?") ||
    path.startsWith("/en#")
  ) {
    return path;
  }
  if (locale === "my") return path;
  return path === "/" ? "/en" : `/en${path}`;
}

/** Remove the /en prefix from a browser pathname to get the logical site path. */
export function stripLocalePrefix(pathname: string): string {
  if (!pathname) return "/";
  if (pathname === "/en") return "/";
  if (
    pathname.startsWith("/en/") ||
    pathname.startsWith("/en?") ||
    pathname.startsWith("/en#")
  ) {
    return pathname.slice(3) || "/";
  }
  return pathname;
}

/**
 * Given the current browser pathname, return the equivalent path in the target
 * locale (used by the language switcher links).
 */
export function switchLocalePath(target: Locale, pathname: string): string {
  return localePath(target, stripLocalePrefix(pathname));
}
