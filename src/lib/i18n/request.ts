import { headers } from "next/headers";
import { type Locale } from "./paths";

export async function getRequestLocale(): Promise<Locale> {
  const headerStore = await headers();
  return headerStore.get("x-locale") === "pt" ? "pt" : "en";
}
