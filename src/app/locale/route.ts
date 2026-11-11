import { type NextRequest } from "next/server";
import { LOCALE_COOKIE, isLocale, pathForLocale } from "@/lib/i18n/paths";
import { redirectToPath, requestIsSecure } from "@/lib/i18n/redirect";

export function GET(request: NextRequest) {
  const set = request.nextUrl.searchParams.get("set");
  const next = request.nextUrl.searchParams.get("next") ?? "/";
  const locale = isLocale(set) ? set : "en";
  const destination = pathForLocale(next.startsWith("/") ? next : "/", locale);
  const response = redirectToPath(request, destination);
  response.cookies.set(LOCALE_COOKIE, locale, {
    path: "/",
    maxAge: 60 * 60 * 24 * 365,
    sameSite: "lax",
    secure: requestIsSecure(request),
  });
  return response;
}
