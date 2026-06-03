import type { Metadata } from "next";
import { XLEAD_SITE_URL } from "@/lib/seo/constants";
import { getBlogCardImage } from "./card-images";
import type { BlogAuthor, BlogPostMeta, BlogRegistryArticle } from "./types";

const SITE = XLEAD_SITE_URL;

export function getPostCanonical(slug: string, meta: BlogPostMeta): string {
  return meta.canonicalUrl ?? `${SITE}/blog/${slug}`;
}

export function buildPostMetadata(
  slug: string,
  registry: BlogRegistryArticle,
  meta: BlogPostMeta,
  author: BlogAuthor,
  isDraft: boolean,
  isProd: boolean,
): Metadata {
  const canonical = getPostCanonical(slug, meta);
  const keywords = [
    meta.primaryKeyword,
    ...(meta.secondaryKeywords ?? []),
    registry.targetKeyword,
  ].filter((k): k is string => Boolean(k));

  const image = getBlogCardImage(slug, registry.cluster);

  return {
    title: meta.seoTitle,
    description: meta.metaDescription,
    keywords,
    alternates: { canonical },
    robots:
      isDraft && isProd
        ? { index: false, follow: false }
        : { index: true, follow: true, googleBot: { index: true, follow: true } },
    openGraph: {
      type: "article",
      locale: "en_US",
      url: canonical,
      siteName: "XLEAD",
      title: meta.seoTitle,
      description: meta.metaDescription,
      publishedTime: registry.datePublished,
      modifiedTime: registry.dateModified,
      authors: [author.name],
      images: [{ url: image, width: 900, height: 563, alt: registry.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: meta.seoTitle,
      description: meta.metaDescription,
      images: [image],
    },
  };
}

export function getSiteBase(): string {
  return SITE;
}
