import type { MetadataRoute } from "next";
import { getCanonicalSiteUrl } from "@/lib/seo/host";

const ALLOWED_BOTS = [
  "*",
  "Googlebot",
  "Googlebot-Image",
  "Bingbot",
  "GPTBot",
  "ChatGPT-User",
  "ClaudeBot",
  "PerplexityBot",
  "Google-Extended",
  "anthropic-ai",
];

export default async function robots(): Promise<MetadataRoute.Robots> {
  const siteUrl = await getCanonicalSiteUrl();
  const host = siteUrl.replace(/^https?:\/\//, "");

  return {
    rules: ALLOWED_BOTS.map((userAgent) => ({
      userAgent,
      allow: ["/", "/llms.txt"],
      disallow: ["/api/", "/app/", "/app"],
    })),
    sitemap: `${siteUrl}/sitemap.xml`,
    host,
  };
}
