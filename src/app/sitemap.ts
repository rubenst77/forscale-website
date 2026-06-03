import type { MetadataRoute } from "next";
import { getPublishableArticles, loadRegistry } from "@/lib/blog/registry";
import { XLEAD_SITE_URL } from "@/lib/seo/constants";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = XLEAD_SITE_URL;
  const now = new Date();

  const keyPages: MetadataRoute.Sitemap = [
    { url: `${base}/`, lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: `${base}/pricing`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${base}/blog`, lastModified: now, changeFrequency: "daily", priority: 0.95 },
  ];

  const clusters = (loadRegistry().clusters ?? []).map((c) => ({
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

  return [...keyPages, ...clusters, ...posts];
}
