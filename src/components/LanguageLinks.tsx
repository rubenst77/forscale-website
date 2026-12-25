"use client";

import { usePathname } from "next/navigation";
import { LANGUAGE_NAMES, LOCALES, translatePath, type ArticleSlugs, type Locale } from "@/lib/i18n";

type LanguageLinksProps = { locale: Locale; label: string; articles: ArticleSlugs; className?: string; hidden?: boolean };

/** The four languages, each one leading to this same page. */
export function LanguageLinks({ locale, label, articles, className, hidden = false }: LanguageLinksProps) {
  const pathname = usePathname();
  return (
    <ul className={className} aria-label={label}>
      {LOCALES.map((item) => (
        <li key={item}>
          <a
            href={translatePath(pathname, item, articles)}
            hrefLang={item}
            lang={item}
            aria-current={item === locale ? "true" : undefined}
            tabIndex={hidden ? -1 : undefined}
          >
            {LANGUAGE_NAMES[item]}
          </a>
        </li>
      ))}
    </ul>
  );
}
