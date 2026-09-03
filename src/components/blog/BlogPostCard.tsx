import Image from "next/image";
import Link from "next/link";
import styles from "@/app/blog/blog.module.css";
import { formatBlogDate } from "@/lib/blog/article-display";
import { getBlogCardImage } from "@/lib/blog/card-images";
import type { BlogRegistryArticle } from "@/lib/blog/types";

type Props = {
  post: BlogRegistryArticle;
};

export function BlogPostCard({ post }: Props) {
  const src = getBlogCardImage(post.slug, post.cluster);

  return (
    <article className={styles.card}>
      <Link href={`/blog/${post.slug}`} className={styles.cardLink}>
        <div className={styles.cardImage}>
          <Image
            src={src}
            alt={post.title}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 900px) 50vw, 33vw"
            className={styles.cardImagePhoto}
          />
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
