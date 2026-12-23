import type { MetadataRoute } from "next";
import articles from "@/tribe/content/articles.json";
import cases from "@/tribe/content/cases.json";
import careers from "@/tribe/content/careers.json";
import { FORSCALE_SITE_URL } from "@/lib/seo/constants";

const STATIC_PATHS = [
  "/",
  "/about-us",
  "/case-studies",
  "/articles",
  "/newsroom",
  "/careers",
  "/contact",
  "/press",
  "/privacy-policy",
  "/terms-of-service",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const pages = STATIC_PATHS.map((path) => ({
    url: `${FORSCALE_SITE_URL}${path === "/" ? "/" : path}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: path === "/" ? 1 : 0.7,
  }));
  const details = [...articles, ...cases, ...careers].map((item) => ({
    url: `${FORSCALE_SITE_URL}${item.href}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: 0.6,
  }));
  return [...pages, ...details];
}
