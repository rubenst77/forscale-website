import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DraftBanner } from "@/components/blog/DraftBanner";
import { JsonLd } from "@/components/blog/JsonLd";
import { MarkdownBody } from "@/components/blog/MarkdownBody";
import { RelatedArticles } from "@/components/blog/RelatedArticles";
import {
  getAllSlugs,
  getDefaultCta,
  getPostJsonLd,
  loadBlogPost,
} from "@/lib/blog/load-post";
import { getPublishableArticles } from "@/lib/blog/registry";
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

  return {
    title: post.meta.seoTitle,
    description: post.meta.metaDescription,
    alternates: {
      canonical: post.meta.canonicalUrl ?? `https://xlead.app/blog/${slug}`,
    },
    robots: isDraft && isProd ? { index: false, follow: false } : undefined,
  };
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = loadBlogPost(slug);
  if (!post) notFound();

  const isProd = process.env.NODE_ENV === "production";
  if (isProd && post.registry.status !== "ready") {
    notFound();
  }

  const jsonLd = getPostJsonLd(slug);
  const cta = post.meta.primaryCta ?? getDefaultCta();
  const author = post.meta.author;

  return (
    <>
      {jsonLd ? <JsonLd data={jsonLd} /> : null}
      <article className={styles.wrap}>
        <Link href="/blog" className={styles.back}>
          ← All articles
        </Link>
        <DraftBanner status={post.registry.status} />
        <p className={styles.metaLine}>
          Published {post.registry.datePublished}
          {post.registry.dateModified !== post.registry.datePublished
            ? ` · Updated ${post.registry.dateModified}`
            : ""}
          {author ? ` · ${author.name}, ${author.role}` : ""}
        </p>
        <MarkdownBody content={post.bodyMarkdown} className={styles.prose} />
        <RelatedArticles
          relatedSlugs={post.registry.relatedSlugs}
          currentSlug={slug}
        />
        <div className={styles.cta}>
          <p>
            <strong>Next step</strong>
          </p>
          <a href={cta.url}>{cta.label} →</a>
        </div>
      </article>
    </>
  );
}
