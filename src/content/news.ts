import fs from "node:fs";
import path from "node:path";
import { LOCALES, PAGES, type ArticleSlugs, type Locale } from "@/lib/i18n";
import { getDictionary } from "@/content/locales";
import { sectionId } from "@/lib/text";

/**
 * Server only: reads content/blog/posts/<folder>. Each folder has meta.json and one Markdown file per language.
 * In the Markdown, the text before the first "##" is the summary, a line with ">" opens a section, and "## FAQ" closes the article.
 */
type ArticleText = {
  slug: string;
  title: string;
  seoTitle: string;
  description: string;
  excerpt: string;
  keywords: string[];
};

type ArticleMeta = Record<Locale, ArticleText> & {
  published: string;
  modified: string;
  category: "comparisons" | "guides";
  /** Order between articles of the same day. */
  order: number;
  author: string;
  related: string[];
};

export type NewsItem = {
  id: string;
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
  slug: string;
  seoTitle: string;
  seoDescription: string;
  keywords: string[];
  modified: string;
  modifiedISO: string;
  ogImage: string;
  minutes: number;
  summary: string;
  body: string;
  sections: { id: string; title: string }[];
  faq: { question: string; answer: string }[];
  related: NewsItem[];
};

const ROOT = path.join(process.cwd(), "content", "blog", "posts");

const IDS = fs.readdirSync(ROOT).filter((id) => fs.existsSync(path.join(ROOT, id, "meta.json")));

const META = new Map<string, ArticleMeta>(
  IDS.map((id) => [id, JSON.parse(fs.readFileSync(path.join(ROOT, id, "meta.json"), "utf8")) as ArticleMeta]),
);

function formatDate(iso: string, locale: Locale) {
  return new Date(`${iso}T12:00:00Z`).toLocaleDateString(getDictionary(locale).dateLocale, {
    month: locale === "en" ? "short" : "long",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}

function toItem(id: string, locale: Locale): NewsItem {
  const meta = META.get(id)!;
  const text = meta[locale];
  return {
    id,
    href: `${PAGES.news[locale]}/${text.slug}`,
    title: text.title,
    description: text.excerpt,
    image: `/news/${id}.webp`,
    category: getDictionary(locale).news.categories[meta.category],
    author: meta.author,
    date: formatDate(meta.published, locale),
    dateISO: meta.published,
  };
}

/** Newest first. */
export function getNews(locale: Locale): NewsItem[] {
  return [...META.entries()]
    .sort(([, a], [, b]) => b.published.localeCompare(a.published) || a.order - b.order)
    .map(([id]) => toItem(id, locale));
}

export function getNewsArticle(slug: string, locale: Locale): NewsArticle | null {
  const found = [...META.entries()].find(([, meta]) => meta[locale].slug === slug);
  if (!found) return null;
  const [id, meta] = found;
  const text = meta[locale];
  const markdown = fs.readFileSync(path.join(ROOT, id, `${locale}.md`), "utf8").replace(/\r\n/g, "\n");

  const start = markdown.search(/^## /m);
  const [body, questions = ""] = markdown.slice(start).split(/^## FAQ\s*$/m);
  const faq = questions
    .split(/^### /m)
    .slice(1)
    .map((block) => {
      const [question, ...answer] = block.split("\n");
      return { question: question.trim(), answer: answer.join("\n").trim() };
    });
  const sections = [...body.matchAll(/^## (.+)$/gm)].map((match) => ({ id: sectionId(match[1]), title: match[1].trim() }));
  if (faq.length) sections.push({ id: "faq", title: getDictionary(locale).news.questions });

  const others = getNews(locale).filter((item) => item.id !== id);
  const related = [...others].sort((a, b) => Number(meta.related.includes(b.id)) - Number(meta.related.includes(a.id)));

  return {
    ...toItem(id, locale),
    slug,
    seoTitle: text.seoTitle,
    seoDescription: text.description,
    keywords: text.keywords,
    modified: formatDate(meta.modified, locale),
    modifiedISO: meta.modified,
    ogImage: `/og/${locale}/${id}.jpg`,
    minutes: Math.max(1, Math.round(markdown.split(/\s+/).length / 220)),
    summary: markdown.slice(0, start).trim(),
    body: body.trim(),
    sections,
    faq,
    related: related.slice(0, 2),
  };
}

export const ARTICLE_SLUGS: ArticleSlugs = Object.fromEntries(
  [...META.entries()].map(([id, meta]) => [id, Object.fromEntries(LOCALES.map((locale) => [locale, meta[locale].slug])) as Record<Locale, string>]),
);
