export const LOCALE_COOKIE = "fs_locale";

export type Locale = "en" | "pt";

export function isLocale(value: string | undefined | null): value is Locale {
  return value === "en" || value === "pt";
}

/** Portuguese is the public default. English lives under /en. The XLead blog stays in English. */
export function localeFromPath(pathname: string): Locale {
  if (pathname === "/en" || pathname.startsWith("/en/")) return "en";
  if (pathname === "/blog" || pathname.startsWith("/blog/")) return "en";
  return "pt";
}

export function isManagedPath(pathname: string): boolean {
  return pathname === "/" || pathname === "/en" || pathname === "/book" || pathname === "/en/book";
}

export function pathForLocale(pathname: string, locale: Locale): string {
  const withoutEn = pathname.replace(/^\/en(?=\/|$)/, "") || "/";
  const normalized = withoutEn.length > 1 && withoutEn.endsWith("/") ? withoutEn.slice(0, -1) : withoutEn;
  if (normalized === "/") return locale === "en" ? "/en" : "/";
  if (normalized === "/book") return locale === "en" ? "/en/book" : "/book";
  return locale === "en" ? "/en" : normalized;
}

export function localizeHref(locale: Locale, href: string): string {
  if (/^https?:\/\//i.test(href) || href.startsWith("/blog") || href.startsWith("/demos") || href.startsWith("#")) {
    return href;
  }
  if (href.startsWith("/#")) {
    return locale === "en" ? `/en${href.slice(1)}` : href;
  }
  if (href === "/" || href === "/book") return pathForLocale(href, locale);
  return href;
}
