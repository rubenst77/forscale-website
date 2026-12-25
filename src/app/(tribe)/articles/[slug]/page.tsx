import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowDotsStatic } from "@/tribe/components/ArrowDots";
import { ArticleBody } from "@/tribe/components/ArticleBody";
import { ArticleCard } from "@/tribe/components/ArticleCard";
import { ArticleToc } from "@/tribe/components/ArticleToc";
import { FadeChars } from "@/tribe/components/FadeChars";
import { JsonLd } from "@/tribe/components/JsonLd";
import { TribeButton } from "@/tribe/components/TribeButton";
import { getNews, getNewsArticle } from "@/tribe/content/news";
import { articleJsonLd } from "@/tribe/content/structured-data";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return getNews().map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = getNewsArticle(slug);
  if (!article) return {};
  const image = { url: article.ogImage, width: 1200, height: 630, alt: article.title };
  return {
    title: `${article.seoTitle} | ForScale AI`,
    description: article.description,
    keywords: article.keywords,
    authors: [{ name: article.writer.name }],
    alternates: { canonical: article.href },
    openGraph: {
      type: "article",
      url: article.href,
      siteName: "ForScale AI",
      title: article.seoTitle,
      description: article.description,
      publishedTime: article.dateISO,
      modifiedTime: article.modifiedISO,
      authors: [article.writer.name],
      images: [image],
    },
    twitter: { card: "summary_large_image", title: article.seoTitle, description: article.description, images: [article.ogImage] },
  };
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = getNewsArticle(slug);
  if (!article) notFound();

  return (
    <main className="w-full">
      <JsonLd data={articleJsonLd(article)} />
      <article>
        <header className="container mx-auto px-5 pt-[160px] pb-16 lg:px-10">
          <div className="relative">
            <Link
              href="/articles"
              aria-label="Back to news"
              className="absolute left-0 top-0 hidden h-12 w-12 cursor-pointer items-center justify-center rounded-full border border-foreground-primary/15 text-foreground-primary/70 transition-colors duration-200 hover:border-brand hover:text-brand lg:flex"
            >
              <ArrowDotsStatic className="h-[16px] w-auto -scale-x-100" />
            </Link>
            <div className="mx-auto flex max-w-[920px] flex-col items-center gap-8 text-center lg:pt-4">
              <p className="font-caption text-xs uppercase tracking-wider">{article.category}</p>
              <FadeChars
                as="h1"
                introOnMount
                text={article.title}
                className="font-serif font-light text-[clamp(2.25rem,5vw,3.75rem)] leading-[1.15] text-balance"
              />
              <p className="max-w-[740px] text-balance font-sans text-[clamp(1.125rem,1.8vw,1.375rem)] font-light leading-[1.5] text-foreground-primary/70">
                {article.description}
              </p>
              <div className="news-meta font-caption text-xs uppercase tracking-wider text-foreground-primary/60">
                <span>{article.writer.name}</span>
                <time dateTime={article.dateISO}>{article.date}</time>
                <span>{article.minutes} min read</span>
              </div>
            </div>
          </div>
        </header>

        <div className="container mx-auto px-5 pb-20 lg:px-10">
          <div className="mx-auto w-full max-w-[1100px]">
            <div className="news-cover">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={article.image} alt="" width={1400} height={934} fetchPriority="high" />
            </div>
          </div>
        </div>

        <div className="container mx-auto px-5 pb-20 lg:px-10">
          <div className="news-layout">
            <aside>
              <ArticleToc sections={article.sections} />
            </aside>
            <div className="news-prose">
              {article.summary ? (
                <div className="news-summary">
                  <h2>In short</h2>
                  <ArticleBody markdown={article.summary} />
                </div>
              ) : null}
              <ArticleBody markdown={article.body} />
              {article.faq.length ? (
                <section id="faq" className="news-faq">
                  <h2>Questions</h2>
                  {article.faq.map((item) => (
                    <details key={item.question}>
                      <summary>
                        <h3>{item.question}</h3>
                      </summary>
                      <div>
                        <ArticleBody markdown={item.answer} />
                      </div>
                    </details>
                  ))}
                </section>
              ) : null}
              <footer className="news-author">
                <p className="font-serif text-2xl font-light">{article.writer.name}</p>
                <p className="font-caption text-[11px] uppercase tracking-wider">{article.writer.role}</p>
                {article.writer.bio ? <p>{article.writer.bio}</p> : null}
                {article.modifiedISO !== article.dateISO ? (
                  <p>
                    Updated <time dateTime={article.modifiedISO}>{article.modified}</time>
                  </p>
                ) : null}
              </footer>
            </div>
          </div>
        </div>
      </article>

      <section className="container mx-auto px-5 lg:px-10">
        <div className="news-cta">
          <h2 className="text-balance font-serif text-3xl font-light leading-tight lg:text-5xl">Find your next customers with XLead.</h2>
          <div>
            <p>Search companies in 180 countries, get verified contacts for the people who decide, and export them to your CRM.</p>
            <TribeButton href="https://xlead.app/pricing" variant="outline-light">
              See plans
            </TribeButton>
          </div>
        </div>
      </section>

      <section className="container mx-auto px-5 pt-24 pb-28 lg:px-10 lg:pb-40">
        <h2 className="font-serif text-3xl font-light lg:text-5xl">Keep reading</h2>
        <div className="grid gap-4 md:grid-cols-2" style={{ marginTop: 40 }}>
          {article.related.map((item) => (
            <ArticleCard key={item.slug} item={item} />
          ))}
        </div>
      </section>
    </main>
  );
}
