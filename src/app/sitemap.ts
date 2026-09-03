import type { MetadataRoute } from "next";
import { getPublishableArticles, loadRegistry } from "@/lib/blog/registry";
import { FORSCALE_SITE_URL, XLEAD_SITE_URL } from "@/lib/seo/constants";
import { getRequestHostname, isXleadHostname } from "@/lib/seo/host";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const hostname = await getRequestHostname();

  if (isXleadHostname(hostname)) {
    return buildXleadSitemap();
  }

  return buildForScaleSitemap();
}

function buildForScaleSitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${FORSCALE_SITE_URL}/`, changeFrequency: "weekly", priority: 1 },
    { url: `${FORSCALE_SITE_URL}/book`, changeFrequency: "monthly", priority: 0.8 },
  ];
}

function buildXleadSitemap(): MetadataRoute.Sitemap {
  const xleadBlog: MetadataRoute.Sitemap = [
    { url: `${XLEAD_SITE_URL}/blog`, changeFrequency: "daily", priority: 0.95 },
  ];

  const clusters = (loadRegistry().clusters ?? []).map((c) => ({
    url: `${XLEAD_SITE_URL}/blog/cluster/${c.id}`,
    changeFrequency: "weekly" as const,
    priority: 0.75,
  }));

  const posts = getPublishableArticles().map((post) => ({
    url: `${XLEAD_SITE_URL}/blog/${post.slug}`,
    lastModified: new Date(post.dateModified),
    changeFrequency: "weekly" as const,
    priority: post.slug === "xlead-vs-apollo" ? 0.95 : 0.85,
  }));

  return [...xleadBlog, ...clusters, ...posts];
}
