import { estimateReadingMinutes, stripArticleDisplayPreamble } from "@/lib/blog/article-display";
import { loadBlogPost } from "@/lib/blog/load-post";
import { loadRegistry } from "@/lib/blog/registry";
import type { BlogAuthor, FaqItem } from "@/lib/blog/types";

/** Server only: reads the Markdown files in content/blog. */
export type NewsItem = {
  slug: string;
  href: string;
  title: string;
  description: string;
  image: string;
  category: string;
  author: string;
  date: string;
  dateISO: string;
};

export type NewsArticle = NewsItem & {
  seoTitle: string;
  keywords: string[];
  modified: string;
  modifiedISO: string;
  ogImage: string;
  minutes: number;
  summary: string;
  body: string;
  sections: { id: string; title: string }[];
  faq: FaqItem[];
  writer: BlogAuthor;
  related: NewsItem[];
};

const CATEGORY: Record<string, string> = {
  comparison: "Comparisons",
  alternatives: "Comparisons",
  listicle: "Comparisons",
  explainer: "Guides",
  howto: "Guides",
};

function formatDate(iso: string) {
  return new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}

export function sectionId(title: string) {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function toItem(slug: string): NewsItem | null {
  const post = loadBlogPost(slug);
  if (!post || post.registry.status !== "ready") return null;
  return {
    slug,
    href: `/articles/${slug}`,
    title: post.registry.title,
    description: post.registry.excerpt ?? post.meta.metaDescription,
    image: `/news/${slug}.webp`,
    category: CATEGORY[post.registry.type] ?? "Guides",
    author: post.meta.author?.name ?? "ForScale",
    date: formatDate(post.registry.datePublished),
    dateISO: post.registry.datePublished,
  };
}

/** Newest first. Articles with the same date keep the order of registry.json. */
export function getNews(): NewsItem[] {
  return loadRegistry()
    .articles.map((article) => toItem(article.slug))
    .filter((item): item is NewsItem => item !== null)
    .sort((a, b) => b.dateISO.localeCompare(a.dateISO));
}

export function getNewsArticle(slug: string): NewsArticle | null {
  const post = loadBlogPost(slug);
  const item = toItem(slug);
  if (!post || !item) return null;

  const summary = post.markdown.match(/^\*\*TL;DR:\*\*\s*([\s\S]*?)(?:\r?\n){2}/m)?.[1].trim() ?? "";
  const body = stripArticleDisplayPreamble(post.bodyMarkdown);
  const sections = [...body.matchAll(/^##\s+(.+)$/gm)].map((match) => {
    const title = match[1].trim();
    return { id: sectionId(title), title };
  });
  if (post.faq.length) sections.push({ id: "faq", title: "Questions" });

  const others = getNews().filter((entry) => entry.slug !== slug);
  const related = [...others].sort(
    (a, b) => Number(post.registry.relatedSlugs.includes(b.slug)) - Number(post.registry.relatedSlugs.includes(a.slug)),
  );

  return {
    ...item,
    seoTitle: post.meta.seoTitle,
    description: post.meta.metaDescription,
    keywords: [post.meta.primaryKeyword, ...(post.meta.secondaryKeywords ?? [])].filter((word): word is string => Boolean(word)),
    modified: formatDate(post.registry.dateModified),
    modifiedISO: post.registry.dateModified,
    ogImage: `/news/${slug}-og.jpg`,
    minutes: estimateReadingMinutes(post.markdown),
    summary,
    body,
    sections,
    faq: post.faq,
    writer: post.meta.author ?? { name: "ForScale", role: "ForScale" },
    related: related.slice(0, 2),
  };
}
