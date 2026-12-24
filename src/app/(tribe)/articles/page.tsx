import type { Metadata } from "next";
import articles from "@/tribe/content/articles.json";
import { INSIGHTS } from "@/tribe/content/insights";
import { VISIBILITY } from "@/tribe/content/visibility";
import { ArticlesListing } from "@/tribe/components/ArticlesListing";

export const metadata: Metadata = {
  title: "Perspectives — ForScale AI",
  description: "Articles, press, and conversations from the frontier of applied AI.",
};

export default function ArticlesPage() {
  const listing = VISIBILITY.tribeArticles
    ? articles
    : INSIGHTS.map((item) => ({
        slug: item.title,
        title: item.title,
        image: item.image,
        category: item.category,
      }));
  return <ArticlesListing articles={listing} />;
}
