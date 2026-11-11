export const LOCALE_COOKIE = "fs_locale";

export type Locale = "en" | "pt";

export function isLocale(value: string | undefined | null): value is Locale {
  return value === "en" || value === "pt";
}

export function localeFromPath(pathname: string): Locale {
  return pathname === "/pt" || pathname.startsWith("/pt/") ? "pt" : "en";
}

export function isManagedPath(pathname: string): boolean {
  return pathname === "/" || pathname === "/book" || pathname === "/pt" || pathname === "/pt/book";
}

export function pathForLocale(pathname: string, locale: Locale): string {
  const bare = pathname.replace(/^\/pt(?=\/|$)/, "") || "/";
  const normalized = bare.length > 1 && bare.endsWith("/") ? bare.slice(0, -1) : bare;
  if (normalized !== "/" && normalized !== "/book") {
    return locale === "pt" ? "/pt" : "/";
  }
  if (locale === "en") return normalized;
  return normalized === "/" ? "/pt" : `/pt${normalized}`;
}

export function localizeHref(locale: Locale, href: string): string {
  if (/^https?:\/\//i.test(href) || href.startsWith("/blog") || href.startsWith("/demos") || href.startsWith("#")) {
    return href;
  }
  if (href.startsWith("/#")) {
    return locale === "pt" ? `/pt${href.slice(1)}` : href;
  }
  if (href === "/" || href === "/book") return pathForLocale(href, locale);
  return href;
}
