import type { Metadata } from "next";
import { ArticlesListing } from "@/tribe/components/ArticlesListing";
import { getNews } from "@/tribe/content/news";

const title = "News and guides | ForScale AI";
const description = "Guides and comparisons on B2B data, sales tools, and AI for growing companies, written by the ForScale team.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/articles" },
  openGraph: { type: "website", url: "/articles", siteName: "ForScale AI", title, description, images: ["/opengraph.png"] },
};

export default function ArticlesPage() {
  return <ArticlesListing articles={getNews()} />;
}
