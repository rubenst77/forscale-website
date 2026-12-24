"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { ArticleCard, FeaturedArticle, type ArticleCardData } from "@/tribe/components/ArticleCard";
import { ArrowDotsStatic } from "@/tribe/components/ArrowDots";
import { FadeChars } from "@/tribe/components/FadeChars";
import { VISIBILITY } from "@/tribe/content/visibility";

const FILTERS = ["All Articles", "Partners", "Culture", "How we AI", "Product"] as const;
const PAGE_SIZE = 9;

const FILTER_SLUG: Record<(typeof FILTERS)[number], string> = {
  "All Articles": "all",
  Partners: "partners",
  Culture: "culture",
  "How we AI": "how-we-ai",
  Product: "product",
};

const SLUG_FILTER = Object.fromEntries(
  Object.entries(FILTER_SLUG).map(([label, slug]) => [slug, label]),
) as Record<string, (typeof FILTERS)[number]>;

type Article = ArticleCardData & { slug: string; featured?: boolean };

function PageArrow({
  direction,
  label,
  disabled,
  onClick,
}: {
  direction: "left" | "right";
  label: string;
  disabled: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      disabled={disabled}
      onClick={onClick}
      className="flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border border-foreground-primary/15 text-foreground-primary/70 transition-colors duration-200 hover:border-brand hover:text-brand disabled:pointer-events-none disabled:opacity-25"
    >
      <ArrowDotsStatic className={`h-[16px] w-auto ${direction === "left" ? "-scale-x-100" : ""}`} />
    </button>
  );
}

export function ArticlesListing({ articles }: { articles: Article[] }) {
  const router = useRouter();
  const pathname = usePathname();
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All Articles");
  const [query, setQuery] = useState("");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [fading, setFading] = useState(false);
  const fadeTimer = useRef<number | null>(null);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      const params = new URLSearchParams(window.location.search);
      const tag = params.get("tag");
      if (tag && SLUG_FILTER[tag]) setFilter(SLUG_FILTER[tag]);
      const nextPage = Number.parseInt(params.get("page") ?? "", 10);
      if (Number.isFinite(nextPage) && nextPage > 1) setPage(nextPage);
    });
    return () => window.cancelAnimationFrame(frame);
  }, []);

  const counts = useMemo(() => {
    const map: Record<string, number> = { "All Articles": articles.length };
    for (const article of articles) {
      if (!article.category) continue;
      map[article.category] = (map[article.category] ?? 0) + 1;
    }
    return map;
  }, [articles]);

  const featured = VISIBILITY.tribeArticles ? (articles.find((article) => article.featured) ?? articles[0]) : undefined;
  const visible = useMemo(() => {
    const q = search.trim().toLowerCase();
    return articles.filter((article) => {
      if (featured && article.slug === featured.slug) return false;
      const matchesFilter = filter === "All Articles" || article.category === filter;
      const haystack = `${article.title} ${article.description ?? ""} ${article.category ?? ""} ${article.author ?? ""}`.toLowerCase();
      return matchesFilter && (!q || haystack.includes(q));
    });
  }, [articles, featured, filter, search]);

  const featuredVisible = useMemo(() => {
    if (!featured) return false;
    const q = search.trim().toLowerCase();
    const matchesFilter = filter === "All Articles" || featured.category === filter;
    const haystack = `${featured.title} ${featured.description ?? ""} ${featured.category ?? ""} ${featured.author ?? ""}`.toLowerCase();
    return matchesFilter && (!q || haystack.includes(q));
  }, [featured, filter, search]);

  const pageCount = Math.max(1, Math.ceil(visible.length / PAGE_SIZE));
  const currentPage = Math.min(page, pageCount);
  const rest = visible.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);
  const showFeatured = Boolean(featured && featuredVisible && currentPage === 1);

  const replaceUrl = (nextPage: number, nextFilter: (typeof FILTERS)[number]) => {
    const params = new URLSearchParams(window.location.search);
    const slug = FILTER_SLUG[nextFilter];
    if (slug === "all") params.delete("tag");
    else params.set("tag", slug);
    if (nextPage <= 1) params.delete("page");
    else params.set("page", String(nextPage));
    const queryString = params.toString();
    router.replace(queryString ? `${pathname}?${queryString}` : pathname, { scroll: false });
  };

  const goToPage = (next: number) => {
    const clamped = Math.min(Math.max(next, 1), pageCount);
    setPage(clamped);
    replaceUrl(clamped, filter);
  };

  const changeFilter = (next: (typeof FILTERS)[number]) => {
    setFading(true);
    if (fadeTimer.current) window.clearTimeout(fadeTimer.current);
    fadeTimer.current = window.setTimeout(() => {
      setFilter(next);
      setPage(1);
      replaceUrl(1, next);
      setFading(false);
    }, 260);
  };

  return (
    <main className="w-full">
      <section className="container relative z-40 mx-auto px-5 pt-45 pb-8 lg:px-10">
        <FadeChars
          as="p"
          introOnMount
          text="Insights"
          className="font-caption text-xs uppercase tracking-wider text-foreground-primary"
        />
        <FadeChars
          as="h1"
          introOnMount
          text="Field notes from the frontier of applied AI."
          className="mt-5 max-w-[24ch] text-balance font-serif text-4xl font-light leading-[1.2] tracking-[-0.015em] lg:text-6xl"
        />
      </section>
      {VISIBILITY.tribeArticles ? (
      <section className="sticky z-20 bg-background-primary/90 backdrop-blur-md">
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-full h-[var(--header-offset,121px)] bg-background-primary/90 backdrop-blur-md" />
        <div className="container mx-auto flex flex-wrap items-center justify-between gap-x-8 gap-y-3 px-6 pt-2 pb-4 lg:px-10">
        <div className="hidden flex-wrap items-center gap-2 lg:flex">
          {FILTERS.map((item) => {
            const active = filter === item;
            return (
              <button
                key={item}
                type="button"
                onClick={() => changeFilter(item)}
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
            onChange={(event) => {
              const value = event.target.value;
              setQuery(value);
              setFading(true);
              if (fadeTimer.current) window.clearTimeout(fadeTimer.current);
              fadeTimer.current = window.setTimeout(() => {
                setSearch(value);
                setPage(1);
                replaceUrl(1, filter);
                setFading(false);
              }, 260);
            }}
            placeholder="Search articles..."
            className="w-full rounded-lg border border-foreground-primary/15 bg-transparent py-2.5 pr-10 pl-10 font-sans text-sm text-foreground-primary placeholder:text-foreground-primary/35 transition-colors duration-300 focus:border-foreground-primary/40 focus:outline-none lg:w-72"
          />
        </label>
        </div>
      </section>
      ) : null}
      <div className={`min-h-[80vh] pb-48 transition-opacity duration-300 ${fading ? "opacity-0" : "opacity-100"}`}>
        {VISIBILITY.tribeArticles && showFeatured && featured?.href ? (
          <section className="container mx-auto px-5 pt-6 pb-0 lg:px-10">
            <FeaturedArticle item={{ ...featured, href: featured.href }} />
          </section>
        ) : null}
        <section className="container mx-auto grid gap-4 px-5 pt-4 md:grid-cols-2 xl:grid-cols-3 lg:px-10">
          {rest.map((article) => (
            <ArticleCard key={article.slug} item={article} />
          ))}
        </section>
        {VISIBILITY.tribeArticles && pageCount > 1 ? (
          <nav aria-label="Pagination" className="mt-24 flex flex-wrap items-center justify-center gap-2">
            <PageArrow direction="left" label="Previous page" disabled={currentPage === 1} onClick={() => goToPage(currentPage - 1)} />
            {Array.from({ length: pageCount }, (_, index) => index + 1).map((item) => (
              <button
                key={item}
                type="button"
                aria-current={item === currentPage ? "page" : undefined}
                aria-label={`Page ${item}`}
                onClick={() => goToPage(item)}
                className={`flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border font-caption text-[12px] tracking-wider transition-colors duration-300 ${
                  item === currentPage
                    ? "border-foreground-primary bg-foreground-primary text-background-primary"
                    : "border-foreground-primary/15 text-foreground-primary/55 hover:border-foreground-primary/40 hover:text-foreground-primary"
                }`}
              >
                {item}
              </button>
            ))}
            <PageArrow direction="right" label="Next page" disabled={currentPage === pageCount} onClick={() => goToPage(currentPage + 1)} />
          </nav>
        ) : null}
      </div>
    </main>
  );
}
