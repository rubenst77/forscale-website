"use client";

import { useMemo, useState } from "react";
import { ArticleCard, FeaturedArticle, type ArticleCardData } from "@/tribe/components/ArticleCard";
import { PageHero } from "@/tribe/components/PageHero";

const FILTERS = ["All Articles", "Partners", "Culture", "How we AI", "Product"] as const;

type Article = ArticleCardData & { slug: string; featured?: boolean };

export function ArticlesListing({ articles }: { articles: Article[] }) {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All Articles");
  const [query, setQuery] = useState("");

  const counts = useMemo(() => {
    const map: Record<string, number> = { "All Articles": articles.length };
    for (const article of articles) {
      if (!article.category) continue;
      map[article.category] = (map[article.category] ?? 0) + 1;
    }
    return map;
  }, [articles]);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return articles.filter((article) => {
      const matchesFilter = filter === "All Articles" || article.category === filter;
      const haystack = `${article.title} ${article.description ?? ""} ${article.author ?? ""}`.toLowerCase();
      return matchesFilter && (!q || haystack.includes(q));
    });
  }, [articles, filter, query]);

  const featured = visible.find((article) => article.featured) ?? visible[0];
  const rest = visible.filter((article) => article.slug !== featured?.slug);

  return (
    <main className="w-full">
      <PageHero eyebrow="Insights" title="Field notes from the frontier of applied AI." />
      <section className="container mx-auto flex flex-wrap items-center justify-between gap-x-8 gap-y-3 px-5 pt-2 pb-4 lg:px-10">
        <div className="hidden flex-wrap items-center gap-2 lg:flex">
          {FILTERS.map((item) => {
            const active = filter === item;
            return (
              <button
                key={item}
                type="button"
                onClick={() => setFilter(item)}
                className={`cursor-pointer rounded-lg border px-4 py-2.5 font-caption text-[11px] uppercase tracking-wider transition-colors duration-300 ${
                  active
                    ? "border-foreground-primary bg-foreground-primary text-background-primary"
                    : "border-foreground-primary/15 text-foreground-primary/55 hover:border-foreground-primary/40 hover:text-foreground-primary"
                }`}
              >
                {item}
                <sup className={`ml-1.5 font-sans text-[9px] tracking-normal ${active ? "text-background-primary/60" : "text-foreground-primary/35"}`}>
                  {counts[item] ?? 0}
                </sup>
              </button>
            );
          })}
        </div>
        <label className="relative w-full lg:ml-auto lg:w-auto">
          <span className="sr-only">Search articles</span>
          <svg
            viewBox="0 0 128 128"
            fill="none"
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-3 h-5 w-5 -translate-y-1/2 text-foreground-primary/40"
          >
            <circle cx="48" cy="8" r="5" fill="currentColor" />
            <circle cx="63.4" cy="11" r="5" fill="currentColor" />
            <circle cx="76.2" cy="19.8" r="5" fill="currentColor" />
            <circle cx="85" cy="32.6" r="5" fill="currentColor" />
            <circle cx="88" cy="48" r="5" fill="currentColor" />
            <circle cx="85" cy="63.4" r="5" fill="currentColor" />
            <circle cx="76.2" cy="76.2" r="5" fill="currentColor" />
            <circle cx="63.4" cy="85" r="5" fill="currentColor" />
            <circle cx="48" cy="88" r="5" fill="currentColor" />
            <circle cx="32.6" cy="85" r="5" fill="currentColor" />
            <circle cx="19.8" cy="76.2" r="5" fill="currentColor" />
            <circle cx="11" cy="63.4" r="5" fill="currentColor" />
            <circle cx="8" cy="48" r="5" fill="currentColor" />
            <circle cx="11" cy="32.6" r="5" fill="currentColor" />
            <circle cx="19.8" cy="19.8" r="5" fill="currentColor" />
            <circle cx="32.6" cy="11" r="5" fill="currentColor" />
            <circle cx="92" cy="92" r="5" fill="currentColor" />
            <circle cx="104" cy="104" r="5" fill="currentColor" />
            <circle cx="116" cy="116" r="5" fill="currentColor" />
          </svg>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search articles..."
            className="w-full rounded-lg border border-foreground-primary/15 bg-transparent py-2.5 pr-10 pl-10 font-sans text-sm text-foreground-primary placeholder:text-foreground-primary/35 transition-colors duration-300 focus:border-foreground-primary/40 focus:outline-none lg:w-72"
          />
        </label>
      </section>
      <div className="min-h-[80vh]">
        {featured ? (
          <section className="container mx-auto px-5 pt-6 lg:px-10">
            <FeaturedArticle item={featured} />
          </section>
        ) : null}
        <section className="container mx-auto grid gap-4 px-5 pt-4 pb-28 md:grid-cols-2 xl:grid-cols-3 lg:px-10">
          {rest.map((article) => (
            <ArticleCard key={article.slug} item={article} />
          ))}
        </section>
      </div>
    </main>
  );
}
