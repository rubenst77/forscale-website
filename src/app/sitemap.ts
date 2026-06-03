import type { MetadataRoute } from "next";
import { getPublishableArticles, loadRegistry } from "@/lib/blog/registry";

export default function sitemap(): MetadataRoute.Sitemap {
  const reg = loadRegistry();
  const base = reg.site.replace(/\/$/, "");
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${base}/`, lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: `${base}/blog`, lastModified: now, changeFrequency: "daily", priority: 0.95 },
  ];

  const clusters = (reg.clusters ?? []).map((c) => ({
    url: `${base}/blog/cluster/${c.id}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: 0.75,
  }));

  const posts = getPublishableArticles().map((post) => ({
    url: `${base}/blog/${post.slug}`,
    lastModified: new Date(post.dateModified),
    changeFrequency: "weekly" as const,
    priority: post.slug === "xlead-vs-apollo" ? 0.95 : 0.85,
  }));

  return [...staticRoutes, ...clusters, ...posts];
}
