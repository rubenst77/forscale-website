import Link from "next/link";
import { ArrowDotsStatic } from "@/components/ArrowDots";
import { smallImage } from "@/lib/images";

export type ArticleCardData = {
  href?: string;
  title: string;
  description?: string;
  image?: string;
  category?: string;
  date?: string;
  author?: string;
};

function truncateDescription(description: string, limit: number) {
  if (description.length <= limit) return description;
  const slice = description.slice(0, limit);
  const lastSpace = slice.lastIndexOf(" ");
  const trimmed = lastSpace > 0 ? slice.slice(0, lastSpace) : slice;
  return `${trimmed.replace(/[\s.,;:\u2014\u2013-]+$/, "")}…`;
}

function cardDescription(item: ArticleCardData) {
  const budget = 135 - item.title.length;
  if (!item.description || budget < 55) return null;
  return truncateDescription(item.description, budget);
}

export function ArticleCard({ item }: { item: ArticleCardData }) {
  const description = cardDescription(item);
  const card = (
      <article className="relative flex h-full min-h-[420px] flex-col items-start rounded-xl bg-white">
        <div className="w-full p-2 pb-0">
          <div className="relative isolate aspect-[3/2] w-full overflow-hidden rounded-lg bg-background-secondary">
            {item.image ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={item.image}
                srcSet={smallImage(item.image, 1400)}
                sizes="(min-width: 768px) 46vw, 70vw"
                loading="lazy"
                decoding="async"
                alt=""
                className="absolute inset-0 h-full w-full scale-[1.04] object-cover transition-transform duration-700 ease-out group-hover:scale-100"
              />
            ) : null}
            <div className="absolute inset-0 bg-foreground-primary/10 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
          </div>
        </div>
        <div className="flex w-full flex-col items-start gap-2 px-8 pt-6">
          {item.category ? (
            <span className="mb-2 w-fit rounded-md border border-foreground-primary/15 px-2.5 py-1 font-caption text-[10px] uppercase tracking-wider text-foreground-primary/65">
              {item.category}
            </span>
          ) : null}
          <h3 className="text-balance font-serif text-xl font-light leading-[1.3] tracking-[-0.01em] transition-colors duration-300 group-hover:text-accent-teal lg:text-2xl">
            {item.title}
          </h3>
          {description ? (
            <p className="mt-1 line-clamp-4 font-sans text-sm leading-relaxed text-foreground-primary/65">
              {description}
            </p>
          ) : null}
        </div>
        <div className="mt-auto flex w-full items-center justify-between gap-4 px-8 pt-6 pb-8">
          <div className="flex flex-col items-start gap-0.5 font-caption text-[11px] uppercase tracking-wider text-foreground-primary/65 lg:flex-row lg:items-center lg:gap-2">
            {item.date ? <span>{item.date}</span> : null}
            {item.author ? (
              <span className="flex items-center gap-2">
                <span aria-hidden="true" className="hidden lg:inline">
                  ·
                </span>
                {item.author}
              </span>
            ) : null}
          </div>
          {item.href ? <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-foreground-primary/15 text-foreground-primary/70 transition-colors duration-200 group-hover:border-brand group-hover:text-brand">
            <ArrowDotsStatic className="h-[13px] w-auto" />
          </span> : null}
        </div>
      </article>
  );

  if (!item.href) {
    return <div className="block h-full w-full">{card}</div>;
  }

  return (
    <Link href={item.href} aria-label={item.title} className="group block h-full w-full">
      {card}
    </Link>
  );
}

export function FeaturedArticle({ item }: { item: ArticleCardData & { href: string } }) {
  return (
    <div className="group relative isolate">
      <Link href={item.href} className="absolute inset-0 z-10">
        <span className="sr-only">{item.title}</span>
      </Link>
      <div className="relative flex flex-col overflow-hidden rounded-xl bg-white lg:flex-row">
        <div className="flex w-full flex-col p-2 lg:w-1/2 lg:shrink-0 lg:pr-0">
          <div className="relative aspect-[3/2] w-full grow overflow-hidden rounded-lg bg-background-secondary">
            {item.image ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={item.image}
                srcSet={smallImage(item.image, 1400)}
                sizes="(min-width: 1024px) 46vw, 70vw"
                fetchPriority="high"
                alt={item.title}
                className="absolute inset-0 h-full w-full scale-[1.04] object-cover transition-transform duration-[900ms] ease-out group-hover:scale-100"
              />
            ) : null}
          </div>
        </div>
        <div className="relative flex flex-1 flex-col items-center justify-center gap-6 p-8 text-center lg:p-12">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-8 bottom-8 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-foreground-primary/15 text-foreground-primary/70 transition-colors duration-200 group-hover:border-brand group-hover:text-brand"
          >
            <ArrowDotsStatic className="h-[13px] w-auto" />
          </span>
          {item.category ? (
            <span className="inline-flex items-center rounded-md border border-foreground-primary/20 px-3.5 py-1.5 font-caption text-[10px] uppercase tracking-wider text-foreground-primary/70">
              {item.category}
            </span>
          ) : null}
          <h2 className="max-w-[22ch] text-balance font-serif text-3xl font-light leading-[1.2] tracking-[-0.015em] lg:text-4xl">{item.title}</h2>
          {item.description ? (
            <p className="line-clamp-3 max-w-md font-sans text-base leading-relaxed text-foreground-primary/65">{item.description}</p>
          ) : null}
          <div className="flex items-center gap-2 font-caption text-[11px] uppercase tracking-wider text-foreground-primary/65">
            {item.author ? <span className="flex items-center gap-2">{item.author}</span> : null}
            {item.date ? (
              <span className="flex items-center gap-2">
                <span aria-hidden="true">·</span>
                {item.date}
              </span>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}
