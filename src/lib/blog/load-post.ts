import fs from "fs";
import path from "path";
import { buildArticleJsonLd } from "./json-ld";
import { getBlogCardImage } from "./card-images";
import { extractNeedsSourceFlags, parseFaqFromMarkdown } from "./parse-faq";
import { getPostDir, getRegistryPath, postExists } from "./paths";
import { getArticleEntry, loadRegistry } from "./registry";
import type { BlogAuthor, BlogCta, BlogPostMeta, LoadedBlogPost } from "./types";

export function loadPostMeta(slug: string): BlogPostMeta {
  const metaPath = path.join(getPostDir(slug), "meta.json");
  return JSON.parse(fs.readFileSync(metaPath, "utf8")) as BlogPostMeta;
}

export function loadPostMarkdown(slug: string): string {
  const articlePath = path.join(getPostDir(slug), "article.md");
  return fs.readFileSync(articlePath, "utf8");
}

export function loadBlogPost(slug: string): LoadedBlogPost | null {
  const registry = getArticleEntry(slug);
  if (!registry || !postExists(slug)) return null;

  const meta = loadPostMeta(slug);
  const markdown = loadPostMarkdown(slug);
  const { bodyMarkdown, faq } = parseFaqFromMarkdown(markdown);
  const needsSourceFlags = extractNeedsSourceFlags(markdown);

  const reg = loadRegistry();
  const author: BlogAuthor = meta.author ?? reg.defaults?.author ?? {
    name: "Ruben Silva",
    role: "Programming Manager, ForScale",
    credentials: "Computer Science",
  };

  return {
    registry,
    meta,
    markdown,
    bodyMarkdown,
    faq,
    needsSourceFlags,
  };
}

export function getPostJsonLd(slug: string): object | null {
  const post = loadBlogPost(slug);
  if (!post) return null;

  const reg = loadRegistry();
  const author = post.meta.author ?? reg.defaults?.author ?? {
    name: "Ruben Silva",
    role: "Programming Manager, ForScale",
    credentials: "Computer Science",
  };

  return buildArticleJsonLd({
    registry: post.registry,
    seoTitle: post.meta.seoTitle,
    metaDescription: post.meta.metaDescription,
    author,
    site: reg.site,
    faq: post.faq,
    image: getBlogCardImage(post.registry.slug, post.registry.cluster),
  });
}

export function getDefaultCta(): BlogCta {
  const reg = loadRegistry();
  return (
    reg.defaults?.cta ?? {
      label: "See plans",
      url: "https://xlead.app/pricing",
    }
  );
}

export function getAllSlugs(): string[] {
  const reg = JSON.parse(fs.readFileSync(getRegistryPath(), "utf8"));
  return (reg.articles as { slug: string }[])
    .filter((a) => postExists(a.slug))
    .map((a) => a.slug);
}
