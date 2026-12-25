import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowDotsStatic } from "@/components/ArrowDots";
import { ArticleBody } from "@/components/ArticleBody";
import { ArticleCard } from "@/components/ArticleCard";
import { ArticleToc } from "@/components/ArticleToc";
import { Button } from "@/components/Button";
import { FadeChars } from "@/components/FadeChars";
import { JsonLd } from "@/components/JsonLd";
import { getDictionary } from "@/content/locales";
import { getNewsArticle } from "@/content/news";
import { smallImage } from "@/lib/images";
import { PAGES, type Locale } from "@/lib/i18n";
import { articleJsonLd } from "@/lib/structured-data";

export function ArticlePage({ locale, slug }: { locale: Locale; slug: string }) {
  const { news: t } = getDictionary(locale);
  const article = getNewsArticle(slug, locale);
  if (!article) notFound();

  return (
    <main className="w-full">
      <JsonLd data={articleJsonLd(article, locale)} />
      <article>
        <header className="container mx-auto px-5 pt-[160px] pb-16 lg:px-10">
          <div className="relative">
            <Link
              href={PAGES.news[locale]}
              aria-label={t.back}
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
                {article.seoDescription}
              </p>
              <div className="news-meta font-caption text-xs uppercase tracking-wider text-foreground-primary/60">
                <span>{article.author}</span>
                <time dateTime={article.dateISO}>{article.date}</time>
                <span>
                  {article.minutes} {t.minutes}
                </span>
              </div>
            </div>
          </div>
        </header>

        <div className="container mx-auto px-5 pb-20 lg:px-10">
          <div className="mx-auto w-full max-w-[1100px]">
            <div className="news-cover">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={article.image}
                srcSet={smallImage(article.image, 1400)}
                sizes="(min-width: 1140px) 1100px, 70vw"
                alt=""
                width={1400}
                height={934}
                fetchPriority="high"
              />
            </div>
          </div>
        </div>

        <div className="container mx-auto px-5 pb-20 lg:px-10">
          <div className="news-layout">
            <aside>
              <ArticleToc sections={article.sections} label={t.toc} />
            </aside>
            <div className="news-prose">
              {article.summary ? (
                <div className="news-summary">
                  <h2>{t.summary}</h2>
                  <ArticleBody markdown={article.summary} locale={locale} />
                </div>
              ) : null}
              <ArticleBody markdown={article.body} locale={locale} />
              {article.faq.length ? (
                <section id="faq" className="news-faq">
                  <h2>{t.questions}</h2>
                  {article.faq.map((item) => (
                    <details key={item.question}>
                      <summary>
                        <h3>{item.question}</h3>
                      </summary>
                      <div>
                        <ArticleBody markdown={item.answer} locale={locale} />
                      </div>
                    </details>
                  ))}
                </section>
              ) : null}
              <footer className="news-author">
                <p className="font-serif text-2xl font-light">{article.author}</p>
                <p className="font-caption text-[11px] uppercase tracking-wider">{t.role}</p>
                <p>{t.bio}</p>
                {article.modifiedISO !== article.dateISO ? (
                  <p>
                    {t.updated} <time dateTime={article.modifiedISO}>{article.modified}</time>
                  </p>
                ) : null}
              </footer>
            </div>
          </div>
        </div>
      </article>

      <section className="container mx-auto px-5 lg:px-10">
        <div className="news-cta">
          <h2 className="text-balance font-serif text-3xl font-light leading-tight lg:text-5xl">{t.ctaTitle}</h2>
          <div>
            <p>{t.ctaBody}</p>
            <Button href="https://xlead.app/pricing" variant="outline-light">
              {t.ctaButton}
            </Button>
          </div>
        </div>
      </section>

      <section className="container mx-auto px-5 pt-24 pb-28 lg:px-10 lg:pb-40">
        <h2 className="font-serif text-3xl font-light lg:text-5xl">{t.more}</h2>
        <div className="grid gap-4 md:grid-cols-2" style={{ marginTop: 40 }}>
          {article.related.map((item) => (
            <ArticleCard key={item.id} item={item} />
          ))}
        </div>
      </section>
    </main>
  );
}
