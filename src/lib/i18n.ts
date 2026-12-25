/** Languages and addresses. English is the base and lives at the root. The others live in /pt, /fr, and /es. */
export const LOCALES = ["en", "pt", "fr", "es"] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = "en";
export const TRANSLATIONS = LOCALES.filter((locale) => locale !== DEFAULT_LOCALE);

export const LANGUAGE_NAMES: Record<Locale, string> = {
  en: "English",
  pt: "Português",
  fr: "Français",
  es: "Español",
};

export type PageKey = "home" | "about" | "work" | "news" | "contact" | "privacy" | "terms";

export const PAGES: Record<PageKey, Record<Locale, string>> = {
  home: { en: "/", pt: "/pt", fr: "/fr", es: "/es" },
  about: { en: "/about-us", pt: "/pt/quem-somos", fr: "/fr/a-propos", es: "/es/quienes-somos" },
  work: { en: "/case-studies", pt: "/pt/projetos", fr: "/fr/realisations", es: "/es/proyectos" },
  news: { en: "/articles", pt: "/pt/artigos", fr: "/fr/articles", es: "/es/articulos" },
  contact: { en: "/contact", pt: "/pt/reuniao", fr: "/fr/contact", es: "/es/contacto" },
  privacy: {
    en: "/privacy-policy",
    pt: "/pt/politica-de-privacidade",
    fr: "/fr/politique-de-confidentialite",
    es: "/es/politica-de-privacidad",
  },
  terms: {
    en: "/terms-of-service",
    pt: "/pt/termos-de-servico",
    fr: "/fr/conditions-d-utilisation",
    es: "/es/terminos-del-servicio",
  },
};

/** The address of each article in each language, by its English address. Comes from content/blog. */
export type ArticleSlugs = Record<string, Record<Locale, string>>;

export function isLocale(value: string): value is Locale {
  return (LOCALES as readonly string[]).includes(value);
}

export function localeOf(pathname: string): Locale {
  const first = pathname.split("/")[1] ?? "";
  return isLocale(first) ? first : DEFAULT_LOCALE;
}

export function isHomePath(pathname: string) {
  return Object.values(PAGES.home).includes(pathname);
}

/** The same page in another language. Works from the address of any language. */
export function translatePath(pathname: string, to: Locale, articles: ArticleSlugs): string {
  const from = localeOf(pathname);
  for (const paths of Object.values(PAGES)) {
    if (paths[from] === pathname) return paths[to];
  }
  if (pathname.startsWith(`${PAGES.work[from]}/`)) {
    return `${PAGES.work[to]}/${pathname.slice(PAGES.work[from].length + 1)}`;
  }
  if (pathname.startsWith(`${PAGES.news[from]}/`)) {
    const slug = pathname.slice(PAGES.news[from].length + 1);
    const entry = Object.values(articles).find((slugs) => slugs[from] === slug);
    return entry ? `${PAGES.news[to]}/${entry[to]}` : PAGES.news[to];
  }
  return PAGES.home[to];
}
