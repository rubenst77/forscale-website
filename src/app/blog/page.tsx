import Link from "next/link";
import { BlogPostCard } from "@/components/blog/BlogPostCard";
import { JsonLd } from "@/components/seo/JsonLd";
import { getPublishableArticles, loadRegistry } from "@/lib/blog/registry";
import { XLEAD_SITE_URL } from "@/lib/seo/constants";
import { buildPublicPageMetadata } from "@/lib/seo/page-metadata";
import styles from "./blog.module.css";

export const metadata = buildPublicPageMetadata({
  title: "Blog | XLEAD by ForScale",
  description:
    "B2B lead data comparisons, Apollo alternatives, and guides on where contact databases get their data.",
  path: "/blog",
});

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
    <main className={styles.pageMain}>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Blog",
          name: "XLEAD blog",
          url: `${XLEAD_SITE_URL}/blog`,
          description:
            "B2B lead data comparisons, Apollo alternatives, and guides on where contact databases get their data.",
          publisher: {
            "@type": "Organization",
            name: "XLEAD by ForScale",
            url: XLEAD_SITE_URL,
          },
        }}
      />
      <header className={styles.pageHeader}>
        <h1 className={styles.indexTitle}>XLEAD blog</h1>
        <p className={styles.indexLead}>
          Practical guides on B2B data sourcing, tool comparisons, and outbound for lean sales
          teams.
        </p>
      </header>

      {clusters.map((cluster) => {
        const posts = byCluster.get(cluster.id) ?? [];
        if (posts.length === 0) return null;
        return (
          <section key={cluster.id} className={styles.clusterSection}>
            <div className={styles.clusterHeading}>
              <h2 className={styles.clusterTitle}>
                <Link href={`/blog/cluster/${cluster.id}`}>{cluster.title}</Link>
              </h2>
              <p className={styles.clusterDesc}>{cluster.description}</p>
            </div>
            <ul className={styles.cardGrid}>
              {posts.map((post) => (
                <li key={post.slug}>
                  <BlogPostCard post={post} />
                </li>
              ))}
            </ul>
          </section>
        );
      })}

      {clusters.length === 0 ? (
        <ul className={styles.cardGrid}>
          {articles.map((post) => (
            <li key={post.slug}>
              <BlogPostCard post={post} />
            </li>
          ))}
        </ul>
      ) : null}
    </main>
  );
}
