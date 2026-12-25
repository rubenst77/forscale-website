import type { MetadataRoute } from "next";
import { getNews, getNewsArticle } from "@/content/news";
import { SITE_URL } from "@/lib/constants";
import { LOCALES } from "@/lib/i18n";
import { languageAlternates } from "@/lib/metadata";
import { allPaths } from "@/views/routes";

/** Every page in the four languages, each one pointing to its translations. */
export default function sitemap(): MetadataRoute.Sitemap {
  return LOCALES.flatMap((locale) => {
    const articles = new Map(getNews(locale).map((item) => [item.href, getNewsArticle(item.href.split("/").pop()!, locale)]));
    return allPaths(locale).map((path) => {
      const article = articles.get(path);
      const languages = Object.fromEntries(
        Object.entries(languageAlternates(path)).map(([language, address]) => [language, `${SITE_URL}${address}`]),
      );
      return {
        url: `${SITE_URL}${path}`,
        lastModified: article?.modifiedISO,
        alternates: { languages },
        images: article ? [`${SITE_URL}${article.image}`] : undefined,
      };
    });
  });
}
