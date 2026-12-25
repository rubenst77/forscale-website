import type { MetadataRoute } from "next";
import { FORSCALE_SITE_URL } from "@/lib/seo/constants";
import { getNews, getNewsArticle } from "@/tribe/content/news";
import { WORK } from "@/tribe/content/work";

export default function sitemap(): MetadataRoute.Sitemap {
  const articles = getNews().map((item) => ({
    url: `${FORSCALE_SITE_URL}${item.href}`,
    lastModified: getNewsArticle(item.slug)?.modifiedISO ?? item.dateISO,
    changeFrequency: "monthly" as const,
    priority: 0.7,
    images: [`${FORSCALE_SITE_URL}${item.image}`],
  }));
  const latest = articles.map((item) => item.lastModified).sort().at(-1);
  return [
    { url: `${FORSCALE_SITE_URL}/`, priority: 1 },
    { url: `${FORSCALE_SITE_URL}/contact`, priority: 0.9 },
    { url: `${FORSCALE_SITE_URL}/about-us`, priority: 0.8 },
    { url: `${FORSCALE_SITE_URL}/case-studies`, priority: 0.8 },
    ...WORK.map((project) => ({ url: `${FORSCALE_SITE_URL}${project.href}`, priority: 0.8 })),
    { url: `${FORSCALE_SITE_URL}/articles`, lastModified: latest, priority: 0.8 },
    ...articles,
    { url: `${FORSCALE_SITE_URL}/privacy-policy`, priority: 0.2 },
    { url: `${FORSCALE_SITE_URL}/terms-of-service`, priority: 0.2 },
  ];
}
