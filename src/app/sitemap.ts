import type { MetadataRoute } from "next";
import { getPublishableArticles, loadRegistry } from "@/lib/blog/registry";

export default function sitemap(): MetadataRoute.Sitemap {
  const site = loadRegistry().site;
  const base = site.replace(/\/$/, "");

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${base}/`, lastModified: new Date(), changeFrequency: "weekly", priority: 1 },
    { url: `${base}/blog`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.9 },
  ];

  const posts = getPublishableArticles().map((post) => ({
    url: `${base}/blog/${post.slug}`,
    lastModified: new Date(post.dateModified),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  return [...staticRoutes, ...posts];
}
