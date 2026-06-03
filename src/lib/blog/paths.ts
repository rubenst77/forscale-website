import fs from "fs";
import path from "path";

/** `content/blog` inside the forscale_web repo (works on Vercel). */
export function getBlogContentRoot(): string {
  return path.join(process.cwd(), "content", "blog");
}

/** Published markdown lives under `posts/{slug}/`. */
export function getPostDir(slug: string): string {
  return path.join(getBlogContentRoot(), "posts", slug);
}

export function postExists(slug: string): boolean {
  return fs.existsSync(path.join(getPostDir(slug), "article.md"));
}

export function getRegistryPath(): string {
  return path.join(getBlogContentRoot(), "registry.json");
}

export function getPipelineManifestPath(): string {
  return path.join(getBlogContentRoot(), "_pipeline", "manifest.json");
}

export function getXleadProductPath(): string {
  return path.join(getBlogContentRoot(), "_data", "xlead-product.json");
}

export function getCompetitorDataPath(competitorId: string): string {
  return path.join(getBlogContentRoot(), "_competitors", `${competitorId}.json`);
}

export function getTemplatesDir(): string {
  return path.join(getBlogContentRoot(), "_templates");
}
