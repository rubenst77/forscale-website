import { NextResponse, type NextRequest } from "next/server";
import { LOCALE_COOKIE, isLocale, localeFromPath, type Locale } from "@/lib/i18n/paths";
import { redirectToPath } from "@/lib/i18n/redirect";

function pairedDestination(pathname: string, locale: Locale): string | null {
  if (pathname === "/" || pathname === "/en") {
    const desired = locale === "en" ? "/en" : "/";
    return desired === pathname ? null : desired;
  }
  if (pathname === "/book" || pathname === "/en/book") {
    const desired = locale === "en" ? "/en/book" : "/book";
    return desired === pathname ? null : desired;
  }
  return null;
}

export function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  const cookie = request.cookies.get(LOCALE_COOKIE)?.value;

  if (isLocale(cookie)) {
    const destination = pairedDestination(pathname, cookie);
    if (destination) return redirectToPath(request, destination, search);
  }

  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-locale", localeFromPath(pathname));
  requestHeaders.set("x-pathname", pathname);

  const response = NextResponse.next({ request: { headers: requestHeaders } });
  response.headers.set("x-pathname", pathname);
  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|.*\\..*).*)"],
};
