import type { Metadata } from "next";
import articles from "@/tribe/content/articles.json";
import { ArticlesListing } from "@/tribe/components/ArticlesListing";

export const metadata: Metadata = {
  title: "Perspectives — Tribe AI",
  description: "Articles, press, and conversations from the frontier of applied AI.",
};

export default function ArticlesPage() {
  return <ArticlesListing articles={articles} />;
}
