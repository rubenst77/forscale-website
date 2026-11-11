import { NextResponse, type NextRequest } from "next/server";

export function redirectToPath(request: NextRequest, pathname: string, search = "") {
  const url = new URL(request.url);
  const host = request.headers.get("x-forwarded-host") ?? request.headers.get("host");
  const proto = request.headers.get("x-forwarded-proto")?.split(",")[0]?.trim();
  if (host) url.host = host;
  if (proto) url.protocol = `${proto}:`;
  url.pathname = pathname;
  url.search = search;
  return NextResponse.redirect(url);
}

export function requestIsSecure(request: NextRequest) {
  const proto = request.headers.get("x-forwarded-proto")?.split(",")[0]?.trim();
  return (proto ?? new URL(request.url).protocol.replace(":", "")) === "https";
}
