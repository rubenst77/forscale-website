import Link from "next/link";
import { notFound } from "next/navigation";
import { MeetLink } from "@/components/pt/MeetLink";
import { forScaleArticle, forScaleArticles } from "@/content/pt/articles";
import { bookHref } from "@/lib/contact/validate";
import { buildPtMetadata } from "@/lib/seo/pt";
import styles from "@/components/pt/page.module.css";

export function generateStaticParams() {
  return forScaleArticles.map((article) => ({ slug: article.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = forScaleArticles.find((item) => item.slug === slug);
  if (!article) return { title: "Artigo não encontrado" };
  return buildPtMetadata({
    title: article.metaTitle,
    description: article.description,
    path: `/artigos/${article.slug}`,
    index: article.indexable,
  });
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = forScaleArticles.find((item) => item.slug === slug);
  if (!article) notFound();

  return (
    <article className={`${styles.measure} ${styles.page} ${styles.article}`}>
      <p className={styles.kicker}>{article.theme}</p>
      <h1 className={styles.h1}>{article.title}</h1>
      <p className={styles.meta}>
        <time dateTime={article.date}>{article.dateLabel}</time>
        <Link href={article.themeHref}>{article.theme}</Link>
      </p>
      <p className={styles.lead}>{article.intro}</p>
      {article.sections.map((section) => (
        <section key={section.heading}>
          <h2>{section.heading}</h2>
          <p className={styles.lead}>{section.body}</p>
        </section>
      ))}
      <p>
        <Link href={forScaleArticle.themeHref}>{article.relatedLabel}</Link>
      </p>
      <div className={styles.actions}>
        <MeetLink href={bookHref("eficiencia-operacional")}>{article.cta}</MeetLink>
      </div>
    </article>
  );
}
