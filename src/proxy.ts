import { NextResponse, type NextRequest } from "next/server";
import {
  LOCALE_COOKIE,
  isLocale,
  isManagedPath,
  localeFromPath,
  pathForLocale,
} from "@/lib/i18n/paths";
import { redirectToPath } from "@/lib/i18n/redirect";

export function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  const pathLocale = localeFromPath(pathname);
  const cookie = request.cookies.get(LOCALE_COOKIE)?.value;
  const country = request.headers.get("x-vercel-ip-country");

  if (isManagedPath(pathname)) {
    const desired = isLocale(cookie) ? cookie : country === "PT" ? "pt" : pathLocale;
    if (desired !== pathLocale) {
      return redirectToPath(request, pathForLocale(pathname, desired), search);
    }
  }

  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-locale", pathLocale);
  requestHeaders.set("x-pathname", pathname);

  const response = NextResponse.next({ request: { headers: requestHeaders } });
  response.headers.set("x-pathname", pathname);
  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|.*\\..*).*)"],
};
