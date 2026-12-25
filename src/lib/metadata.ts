import type { Metadata } from "next";
import { ARTICLE_SLUGS } from "@/content/news";
import { getDictionary } from "@/content/locales";
import { DEFAULT_LOCALE, LOCALES, translatePath, type Locale } from "@/lib/i18n";

/** The addresses of a page in every language, for search engines (hreflang). */
export function languageAlternates(path: string) {
  const languages: Record<string, string> = Object.fromEntries(
    LOCALES.map((locale) => [locale, translatePath(path, locale, ARTICLE_SLUGS)]),
  );
  return { ...languages, "x-default": languages[DEFAULT_LOCALE] };
}

type PageMetadata = {
  locale: Locale;
  path: string;
  title: string;
  description: string;
  image?: string;
  imageAlt?: string;
  keywords?: string[];
  article?: { published: string; modified: string; author: string };
};

export function pageMetadata({ locale, path, title, description, image, imageAlt, keywords, article }: PageMetadata): Metadata {
  const picture = { url: image ?? `/og/${locale}/home.jpg`, width: 1200, height: 630, alt: imageAlt ?? "ForScale AI" };
  const shared = {
    url: path,
    siteName: "ForScale AI",
    locale: getDictionary(locale).ogLocale,
    alternateLocale: LOCALES.filter((other) => other !== locale).map((other) => getDictionary(other).ogLocale),
    title,
    description,
    images: [picture],
  };
  return {
    title,
    description,
    keywords,
    alternates: { canonical: path, languages: languageAlternates(path) },
    openGraph: article
      ? { type: "article", publishedTime: article.published, modifiedTime: article.modified, authors: [article.author], ...shared }
      : { type: "website", ...shared },
    twitter: { card: "summary_large_image", title, description, images: [picture.url] },
  };
}
