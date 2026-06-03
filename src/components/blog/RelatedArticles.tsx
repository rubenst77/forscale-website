import Link from "next/link";
import styles from "@/app/blog/blog.module.css";
import { getArticleEntry } from "@/lib/blog/registry";
import type { BlogRegistryArticle } from "@/lib/blog/types";

type Props = {
  relatedSlugs: string[];
  currentSlug: string;
};

export function RelatedArticles({ relatedSlugs, currentSlug }: Props) {
  const items = relatedSlugs
    .filter((s) => s !== currentSlug)
    .map((slug) => getArticleEntry(slug))
    .filter((a): a is BlogRegistryArticle => Boolean(a));

  if (items.length === 0) return null;

  return (
    <aside className={styles.related} aria-labelledby="related-heading">
      <h2 id="related-heading" className={styles.relatedTitle}>
        Related articles
      </h2>
      <ul className={styles.relatedList}>
        {items.map((post) => (
          <li key={post.slug}>
            <Link href={`/blog/${post.slug}`} className={styles.relatedLink}>
              {post.title}
            </Link>
            {post.excerpt ? (
              <p className={styles.relatedExcerpt}>{post.excerpt}</p>
            ) : null}
          </li>
        ))}
      </ul>
    </aside>
  );
}
