import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArticleHero } from "@/components/blog/ArticleHero";
import { DraftBanner } from "@/components/blog/DraftBanner";
import { MarkdownBody } from "@/components/blog/MarkdownBody";
import { RelatedArticles } from "@/components/blog/RelatedArticles";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  estimateReadingMinutes,
  stripArticleDisplayPreamble,
} from "@/lib/blog/article-display";
import {
  getAllSlugs,
  getDefaultCta,
  getPostJsonLd,
  loadBlogPost,
} from "@/lib/blog/load-post";
import { getPublishableArticles, loadRegistry } from "@/lib/blog/registry";
import { buildPostMetadata } from "@/lib/blog/seo-metadata";
import styles from "../blog.module.css";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  const slugs =
    process.env.NODE_ENV === "production"
      ? getPublishableArticles().map((a) => a.slug)
      : getAllSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = loadBlogPost(slug);
  if (!post) return { title: "Not found" };

  const isDraft = post.registry.status === "draft";
  const isProd = process.env.NODE_ENV === "production";
  const reg = loadRegistry();
  const author = post.meta.author ?? reg.defaults?.author ?? {
    name: "Ruben Silva",
    role: "Programming Manager, ForScale",
    credentials: "Computer Science",
  };

  return buildPostMetadata(slug, post.registry, post.meta, author, isDraft, isProd);
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = loadBlogPost(slug);
  if (!post) notFound();

  const isProd = process.env.NODE_ENV === "production";
  if (isProd && post.registry.status !== "ready") {
    notFound();
  }

  const cta = post.meta.primaryCta ?? getDefaultCta();
  const author = post.meta.author;
  const bodyMarkdown = stripArticleDisplayPreamble(post.bodyMarkdown);
  const readingMinutes = estimateReadingMinutes(post.bodyMarkdown);

  const articleJsonLd = getPostJsonLd(slug);

  return (
    <article className={styles.articlePage}>
        {articleJsonLd ? <JsonLd data={articleJsonLd} /> : null}
        <Link href="/blog" className={styles.back}>
          ← All articles
        </Link>
        <DraftBanner status={post.registry.status} />
        <ArticleHero
          post={post.registry}
          author={author}
          readingMinutes={readingMinutes}
        />
        <div className={styles.articleBody}>
          <MarkdownBody content={bodyMarkdown} className={styles.prose} />
        </div>
        <RelatedArticles relatedSlugs={post.registry.relatedSlugs} currentSlug={slug} />
        <div className={styles.cta}>
          <p>
            <strong>Next step:</strong> {cta.label}
          </p>
          <a href={cta.url}>{cta.label} »</a>
        </div>
    </article>
  );
}
