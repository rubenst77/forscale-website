import type { MetadataRoute } from "next";
import { publicPtPaths } from "@/content/pt/site";
import { hasCaseStudies } from "@/content/work";
import { getPublishableArticles, loadRegistry } from "@/lib/blog/registry";
import { FORSCALE_SITE_URL, XLEAD_SITE_URL } from "@/lib/seo/constants";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const forscalePages: MetadataRoute.Sitemap = [
    ...publicPtPaths.filter((path) => path !== "/portfolio" || hasCaseStudies()).map((path) => ({
      url: `${FORSCALE_SITE_URL}${path === "/" ? "/" : path}`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: path === "/" ? 1 : 0.7,
    })),
    { url: `${FORSCALE_SITE_URL}/en`, lastModified: now, changeFrequency: "weekly", priority: 0.6 },
    { url: `${FORSCALE_SITE_URL}/en/book`, lastModified: now, changeFrequency: "monthly", priority: 0.4 },
  ];

  const xleadBlog: MetadataRoute.Sitemap = [
    { url: `${XLEAD_SITE_URL}/blog`, lastModified: now, changeFrequency: "daily", priority: 0.95 },
  ];

  const clusters = (loadRegistry().clusters ?? []).map((cluster) => ({
    url: `${XLEAD_SITE_URL}/blog/cluster/${cluster.id}`,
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
