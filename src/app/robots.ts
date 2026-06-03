import type { MetadataRoute } from "next";
import { loadRegistry } from "@/lib/blog/registry";

export default function robots(): MetadataRoute.Robots {
  const site = loadRegistry().site.replace(/\/$/, "");
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${site}/sitemap.xml`,
  };
}
