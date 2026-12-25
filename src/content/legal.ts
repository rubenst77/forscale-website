import fs from "node:fs";
import path from "node:path";
import type { Locale } from "@/lib/i18n";
import { getDictionary } from "@/content/locales";

export type LegalKey = "privacy" | "terms";

/** Change this date when the texts in content/legal change. */
const UPDATED = "2026-12-25";

/** Server only: reads content/legal/<name>.<language>.md. */
export function getLegal(key: LegalKey, locale: Locale) {
  const dictionary = getDictionary(locale);
  return {
    ...dictionary.legal[key],
    updatedISO: UPDATED,
    updated: new Date(`${UPDATED}T12:00:00Z`).toLocaleDateString(dictionary.dateLocale, { dateStyle: "long", timeZone: "UTC" }),
    body: fs.readFileSync(path.join(process.cwd(), "content", "legal", `${key}.${locale}.md`), "utf8"),
  };
}
