export type BlogPostType = "comparison" | "alternatives" | "listicle" | "howto" | "explainer";

export type BlogPostStatus = "draft" | "ready";

export interface BlogAuthor {
  name: string;
  role: string;
  credentials?: string;
  bio?: string;
}

export interface BlogCta {
  label: string;
  url: string;
}

export interface BlogClusterDef {
  id: string;
  title: string;
  description: string;
}

export interface BlogRegistryArticle {
  slug: string;
  title: string;
  type: BlogPostType;
  targetKeyword: string;
  cluster: string;
  competitors: string[];
  relatedSlugs: string[];
  datePublished: string;
  dateModified: string;
  status: BlogPostStatus;
  excerpt?: string;
}

export interface BlogRegistry {
  version: number;
  site: string;
  defaults?: {
    author?: BlogAuthor;
    cta?: BlogCta;
  };
  clusters?: BlogClusterDef[];
  articles: BlogRegistryArticle[];
}

export interface BlogPostMeta {
  slug: string;
  canonicalUrl?: string;
  seoTitle: string;
  metaDescription: string;
  primaryKeyword?: string;
  secondaryKeywords?: string[];
  articleType?: string;
  author?: BlogAuthor;
  primaryCta?: BlogCta;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface LoadedBlogPost {
  registry: BlogRegistryArticle;
  meta: BlogPostMeta;
  markdown: string;
  bodyMarkdown: string;
  faq: FaqItem[];
  needsSourceFlags: string[];
}
