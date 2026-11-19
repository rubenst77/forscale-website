import { headers } from "next/headers";
import { isLocale, localeFromPath, type Locale } from "./paths";

export async function getRequestLocale(): Promise<Locale> {
  const headerStore = await headers();
  const explicit = headerStore.get("x-locale");
  if (isLocale(explicit)) return explicit;
  return localeFromPath(headerStore.get("x-pathname") ?? "");
}
