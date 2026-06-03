import Link from "next/link";
import type { Metadata } from "next";
import { getPublishableArticles, loadRegistry } from "@/lib/blog/registry";
import styles from "./blog.module.css";

export const metadata: Metadata = {
  title: "Blog | XLEAD by ForScale",
  description:
    "B2B lead data comparisons, Apollo alternatives, and guides on where contact databases get their data.",
};

export default function BlogIndexPage() {
  const registry = loadRegistry();
  const articles = getPublishableArticles();
  const clusters = registry.clusters ?? [];

  const byCluster = new Map<string, typeof articles>();
  for (const post of articles) {
    const list = byCluster.get(post.cluster) ?? [];
    list.push(post);
    byCluster.set(post.cluster, list);
  }

  return (
    <main className={styles.wrap}>
      <Link href="/" className={styles.back}>
        ← ForScale home
      </Link>
      <h1 className={styles.indexTitle}>XLEAD blog</h1>
      <p className={styles.indexLead}>
        Practical guides on B2B data sourcing, tool comparisons, and outbound for lean sales teams.
      </p>

      {clusters.map((cluster) => {
        const posts = byCluster.get(cluster.id) ?? [];
        if (posts.length === 0) return null;
        return (
          <section key={cluster.id} className={styles.clusterSection}>
            <h2 className={styles.clusterTitle}>
              <Link href={`/blog/cluster/${cluster.id}`}>{cluster.title}</Link>
            </h2>
            <p className={styles.clusterDesc}>{cluster.description}</p>
            <ul className={styles.postList}>
              {posts.map((post) => (
                <li key={post.slug}>
                  <Link href={`/blog/${post.slug}`}>
                    {post.title}
                    {post.status === "draft" ? (
                      <span className={styles.statusDraft}>draft</span>
                    ) : null}
                  </Link>
                  {post.excerpt ? <p className={styles.postExcerpt}>{post.excerpt}</p> : null}
                </li>
              ))}
            </ul>
          </section>
        );
      })}

      {clusters.length === 0 ? (
        <ul className={styles.postList}>
          {articles.map((post) => (
            <li key={post.slug}>
              <Link href={`/blog/${post.slug}`}>{post.title}</Link>
            </li>
          ))}
        </ul>
      ) : null}
    </main>
  );
}
