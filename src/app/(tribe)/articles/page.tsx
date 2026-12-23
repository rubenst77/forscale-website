import type { Metadata } from "next";
import articles from "@/tribe/content/articles.json";
import { ArticleCard } from "@/tribe/components/ArticleCard";
import { PageHero } from "@/tribe/components/PageHero";

export const metadata: Metadata = {
  title: "Perspectives — Tribe AI",
  description: "Articles, press, and conversations from the frontier of applied AI.",
};

export default function ArticlesPage() {
  return (
    <main className="w-full">
      <PageHero
        eyebrow="Insights"
        title="Field notes from the frontier of applied AI."
      />
      <section className="container mx-auto grid gap-4 px-5 pb-28 md:grid-cols-2 xl:grid-cols-3 lg:px-10">
        {articles.map((article) => (
          <ArticleCard
            key={article.slug}
            item={{
              href: article.href,
              title: article.title,
              description: article.description,
              image: article.image,
            }}
          />
        ))}
      </section>
    </main>
  );
}
