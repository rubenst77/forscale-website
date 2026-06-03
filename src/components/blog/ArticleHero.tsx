import Link from "next/link";
import styles from "@/app/blog/blog.module.css";
import { formatBlogDate } from "@/lib/blog/article-display";
import type { BlogAuthor, BlogRegistryArticle } from "@/lib/blog/types";

type Props = {
  post: BlogRegistryArticle;
  author?: BlogAuthor;
  readingMinutes: number;
};

export function ArticleHero({ post, author, readingMinutes }: Props) {
  return (
    <header className={styles.articleHero}>
      <nav className={styles.breadcrumbs} aria-label="Breadcrumb">
        <Link href="https://xlead.app">Home</Link>
        <span aria-hidden="true"> &gt; </span>
        <Link href="/blog">Blog</Link>
        <span aria-hidden="true"> &gt; </span>
        <span>{post.title}</span>
      </nav>
      <h1 className={styles.articleTitle}>{post.title}</h1>
      <div className={styles.titleRule} aria-hidden />
      <p className={styles.articleDate}>
        <time dateTime={post.datePublished}>{formatBlogDate(post.datePublished)}</time>
      </p>
      <div className={styles.articleMeta}>
        {author ? (
          <>
            <p>
              <strong>By:</strong> {author.name}
            </p>
            <p className={styles.articleByline}>
              {author.role}
              {author.credentials ? ` · ${author.credentials}` : ""}
            </p>
          </>
        ) : null}
        <p>
          <strong>Reading time:</strong> {readingMinutes} min
        </p>
      </div>
    </header>
  );
}
