import { en } from "./en";
import { pt } from "./pt";
import type { SiteCopy } from "./types";
import type { Locale } from "@/lib/i18n/paths";

const copies: Record<Locale, SiteCopy> = { en, pt };

export function getCopy(locale: Locale): SiteCopy {
  return copies[locale];
}

export type { SiteCopy } from "./types";
