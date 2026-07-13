import type { MetadataRoute } from "next";
import { XLEAD_SITE_URL } from "@/lib/seo/constants";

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

export default function robots(): MetadataRoute.Robots {
  return {
    rules: ALLOWED_BOTS.map((userAgent) => ({
      userAgent,
      allow: "/",
      disallow: ["/api/", "/app/", "/app"],
    })),
    sitemap: `${XLEAD_SITE_URL}/sitemap.xml`,
    host: XLEAD_SITE_URL.replace(/^https?:\/\//, ""),
  };
}
