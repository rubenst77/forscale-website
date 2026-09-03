import { headers } from "next/headers";
import { FORSCALE_SITE_URL, XLEAD_SITE_URL } from "./constants";

export async function getRequestHostname(): Promise<string> {
  const headerList = await headers();
  const raw = headerList.get("x-forwarded-host") ?? headerList.get("host") ?? "";
  return raw.split(":")[0]?.trim().toLowerCase() ?? "";
}

export function isXleadHostname(hostname: string): boolean {
  const host = hostname.replace(/^www\./, "");
  return host === "xlead.app" || host.endsWith(".xlead.app");
}

export async function getCanonicalSiteUrl(): Promise<string> {
  const hostname = await getRequestHostname();
  return isXleadHostname(hostname) ? XLEAD_SITE_URL : FORSCALE_SITE_URL;
}
