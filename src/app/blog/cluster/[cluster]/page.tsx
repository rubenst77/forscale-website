import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  getArticlesByCluster,
  getClusterDef,
  loadRegistry,
} from "@/lib/blog/registry";
import styles from "../../blog.module.css";

type PageProps = {
  params: Promise<{ cluster: string }>;
};

export function generateStaticParams() {
  const clusters = loadRegistry().clusters ?? [];
  return clusters.map((c) => ({ cluster: c.id }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { cluster } = await params;
  const def = getClusterDef(cluster);
  if (!def) return { title: "Cluster not found" };
  return {
    title: `${def.title} | XLEAD blog`,
    description: def.description,
  };
}

export default async function BlogClusterPage({ params }: PageProps) {
  const { cluster } = await params;
  const def = getClusterDef(cluster);
  if (!def) notFound();

  const isProd = process.env.NODE_ENV === "production";
  const allInCluster = getArticlesByCluster(cluster);
  const posts = isProd
    ? allInCluster.filter((p) => p.status === "ready")
    : allInCluster;

  if (isProd && posts.length === 0) notFound();

  return (
    <main className={styles.wrap}>
      <Link href="/blog" className={styles.back}>
        ← All articles
      </Link>
      <h1 className={styles.indexTitle}>{def.title}</h1>
      <p className={styles.indexLead}>{def.description}</p>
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
    </main>
  );
}
