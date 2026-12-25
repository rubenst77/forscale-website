import type { Locale } from "@/lib/i18n";
import { en, type Dictionary } from "@/content/locales/en";
import { es } from "@/content/locales/es";
import { fr } from "@/content/locales/fr";
import { pt } from "@/content/locales/pt";

const DICTIONARIES: Record<Locale, Dictionary> = { en, pt, fr, es };

/** Server only, so the browser receives one language and never the four. */
export function getDictionary(locale: Locale): Dictionary {
  return DICTIONARIES[locale];
}

export type { Dictionary };
