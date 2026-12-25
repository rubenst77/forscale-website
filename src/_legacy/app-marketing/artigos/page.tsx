import Link from "next/link";
import { forScaleArticles } from "@/content/pt/articles";
import { articlesPage } from "@/content/pt/site";
import { buildPtMetadata } from "@/lib/seo/pt";
import styles from "@/components/pt/page.module.css";

export const metadata = buildPtMetadata({
  title: articlesPage.title,
  description: articlesPage.description,
  path: "/artigos",
});

export default function Page() {
  const [featured, ...rest] = forScaleArticles;

  return (
    <article className={`${styles.measure} ${styles.page}`}>
      <h1 className={styles.h1}>{articlesPage.h1}</h1>
      <p className={styles.lead}>{articlesPage.intro}</p>
      {featured ? (
        <Link className={styles.featured} href={`/artigos/${featured.slug}`}>
          <strong>{featured.title}</strong>
          <span className={styles.lead}>{featured.description}</span>
          <span className={styles.meta}>
            <span>{featured.theme}</span>
            <span>{featured.dateLabel}</span>
          </span>
        </Link>
      ) : null}
      {rest.map((article) => (
        <Link key={article.slug} className={styles.featured} href={`/artigos/${article.slug}`}>
          <strong>{article.title}</strong>
          <span className={styles.meta}>
            <span>{article.theme}</span>
            <span>{article.dateLabel}</span>
          </span>
        </Link>
      ))}
      <p className={styles.lead}>{articlesPage.xlead}</p>
      <p>
        <Link href="/blog">{articlesPage.xleadLink}</Link>
      </p>
    </article>
  );
}
