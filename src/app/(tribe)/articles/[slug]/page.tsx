import type { Metadata } from "next";
import { notFound } from "next/navigation";
import articles from "@/tribe/content/articles.json";
import { VISIBILITY } from "@/tribe/content/visibility";
import { HtmlBody } from "@/tribe/components/HtmlBody";
import { PageHero } from "@/tribe/components/PageHero";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  if (!VISIBILITY.tribeArticles) return [];
  return articles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = articles.find((item) => item.slug === slug);
  if (!article) return {};
  return { title: article.seoTitle, description: article.description };
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  if (!VISIBILITY.tribeArticles) notFound();
  const article = articles.find((item) => item.slug === slug);
  if (!article) notFound();
  return (
    <main className="w-full bg-background-primary">
      {article.bodyHtml ? (
        <HtmlBody html={article.bodyHtml} />
      ) : (
        <>
          <PageHero eyebrow="Insights" title={article.title} description={article.description} />
        </>
      )}
    </main>
  );
}
