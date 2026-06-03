import fs from "fs";
import { getRegistryPath } from "./paths";
import type { BlogRegistry, BlogRegistryArticle, BlogPostStatus } from "./types";

let cached: BlogRegistry | null = null;

export function loadRegistry(): BlogRegistry {
  if (cached) return cached;
  const raw = fs.readFileSync(getRegistryPath(), "utf8");
  cached = JSON.parse(raw) as BlogRegistry;
  return cached;
}

export function getArticleEntry(slug: string): BlogRegistryArticle | undefined {
  return loadRegistry().articles.find((a) => a.slug === slug);
}

export function getVisibleArticles(statusFilter?: BlogPostStatus): BlogRegistryArticle[] {
  const all = loadRegistry().articles;
  if (!statusFilter) return all;
  return all.filter((a) => a.status === statusFilter);
}

export function getArticlesByCluster(clusterId: string): BlogRegistryArticle[] {
  return loadRegistry().articles.filter((a) => a.cluster === clusterId);
}

export function getClusterDef(clusterId: string) {
  return loadRegistry().clusters?.find((c) => c.id === clusterId);
}

/** Production shows only `ready`; development shows all statuses. */
export function getPublishableArticles(): BlogRegistryArticle[] {
  const isProd = process.env.NODE_ENV === "production";
  return isProd
    ? loadRegistry().articles.filter((a) => a.status === "ready")
    : loadRegistry().articles;
}

export function clearRegistryCache(): void {
  cached = null;
}
