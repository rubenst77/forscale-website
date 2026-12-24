import type { MetadataRoute } from "next";
import { FORSCALE_SITE_URL } from "@/lib/seo/constants";

const STATIC_PATHS = ["/", "/about-us", "/articles", "/contact"];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return STATIC_PATHS.map((path) => ({
    url: `${FORSCALE_SITE_URL}${path === "/" ? "/" : path}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: path === "/" ? 1 : 0.7,
  }));
}
