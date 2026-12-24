import type { MetadataRoute } from "next";
import { FORSCALE_SITE_URL } from "@/lib/seo/constants";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      disallow: "/",
    },
    sitemap: `${FORSCALE_SITE_URL}/sitemap.xml`,
    host: FORSCALE_SITE_URL.replace(/^https?:\/\//, ""),
  };
}
