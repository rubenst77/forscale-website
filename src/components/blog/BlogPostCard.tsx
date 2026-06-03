import Link from "next/link";
import styles from "@/app/blog/blog.module.css";
import { formatBlogDate } from "@/lib/blog/article-display";
import type { BlogRegistryArticle } from "@/lib/blog/types";

type Props = {
  post: BlogRegistryArticle;
};

export function BlogPostCard({ post }: Props) {
  return (
    <article className={styles.card}>
      <Link href={`/blog/${post.slug}`} className={styles.cardLink}>
        <div className={styles.cardImage} aria-hidden>
          <span className={styles.cardImageLabel}>XLEAD</span>
        </div>
        <h3 className={styles.cardTitle}>{post.title}</h3>
        <time className={styles.cardDate} dateTime={post.datePublished}>
          {formatBlogDate(post.datePublished)}
        </time>
        <span className={styles.cardCta}>Read blog post »</span>
      </Link>
    </article>
  );
}
