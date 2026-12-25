import type { MetadataRoute } from "next";
import { FORSCALE_SITE_URL } from "@/lib/seo/constants";
import { SITE_INDEXABLE } from "@/lib/seo/launch";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: SITE_INDEXABLE ? { userAgent: "*", allow: "/", disallow: "/api/" } : { userAgent: "*", disallow: "/" },
    sitemap: `${FORSCALE_SITE_URL}/sitemap.xml`,
    host: FORSCALE_SITE_URL.replace(/^https?:\/\//, ""),
  };
}
