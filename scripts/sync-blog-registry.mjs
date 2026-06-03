#!/usr/bin/env node
/**
 * Merge _pipeline/manifest.json into registry.json (taxonomy + status).
 * Only includes manifest rows that have posts/{slug}/article.md OR status planned (registry optional).
 */
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const BLOG = path.join(__dirname, "..", "content", "blog");
const REGISTRY = path.join(BLOG, "registry.json");
const MANIFEST = path.join(BLOG, "_pipeline", "manifest.json");

const registry = JSON.parse(fs.readFileSync(REGISTRY, "utf8"));
const manifest = JSON.parse(fs.readFileSync(MANIFEST, "utf8"));

const clusterDefs = new Map((registry.clusters ?? []).map((c) => [c.id, c]));
for (const [id, desc] of Object.entries(manifest.clusters ?? {})) {
  if (!clusterDefs.has(id)) {
    clusterDefs.set(id, {
      id,
      title: id.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase()),
      description: desc,
    });
  }
}

const existing = new Map(registry.articles.map((a) => [a.slug, a]));
const today = new Date().toISOString().slice(0, 10);

for (const item of manifest.items) {
  const postDir = path.join(BLOG, "posts", item.slug);
  const hasPost = fs.existsSync(path.join(postDir, "article.md"));
  if (!hasPost && item.status === "planned") continue;

  const prev = existing.get(item.slug);
  const title =
    prev?.title ??
    item.slug
      .split("-")
      .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
      .join(" ");

  const entry = {
    slug: item.slug,
    title: prev?.title ?? title,
    type: item.type,
    targetKeyword: item.targetKeyword,
    cluster: item.cluster,
    competitors: item.competitors ?? [],
    relatedSlugs: prev?.relatedSlugs ?? [],
    datePublished: prev?.datePublished ?? today,
    dateModified: today,
    status: item.status === "ready" ? "ready" : item.status === "draft" ? "draft" : prev?.status ?? "draft",
    excerpt: prev?.excerpt ?? "",
  };

  if (hasPost && entry.status === "planned") entry.status = "draft";
  existing.set(item.slug, entry);
}

registry.clusters = [...clusterDefs.values()];
registry.articles = [...existing.values()].sort((a, b) =>
  a.slug.localeCompare(b.slug),
);

fs.writeFileSync(REGISTRY, JSON.stringify(registry, null, 2) + "\n");
console.log(`Registry updated: ${registry.articles.length} articles, ${registry.clusters.length} clusters.`);
