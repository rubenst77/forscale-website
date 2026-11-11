import type { MetadataRoute } from "next";
import { getPublishableArticles, loadRegistry } from "@/lib/blog/registry";
import { FORSCALE_SITE_URL, XLEAD_SITE_URL } from "@/lib/seo/constants";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const forscalePages: MetadataRoute.Sitemap = [
    { url: `${FORSCALE_SITE_URL}/`, lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: `${FORSCALE_SITE_URL}/pt`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${FORSCALE_SITE_URL}/book`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${FORSCALE_SITE_URL}/pt/book`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
  ];

  const xleadBlog: MetadataRoute.Sitemap = [
    { url: `${XLEAD_SITE_URL}/blog`, lastModified: now, changeFrequency: "daily", priority: 0.95 },
  ];

  const clusters = (loadRegistry().clusters ?? []).map((c) => ({
    url: `${XLEAD_SITE_URL}/blog/cluster/${c.id}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: 0.75,
  }));

  const posts = getPublishableArticles().map((post) => ({
    url: `${XLEAD_SITE_URL}/blog/${post.slug}`,
    lastModified: new Date(post.dateModified),
    changeFrequency: "weekly" as const,
    priority: post.slug === "xlead-vs-apollo" ? 0.95 : 0.85,
  }));

  return [...forscalePages, ...xleadBlog, ...clusters, ...posts];
}
