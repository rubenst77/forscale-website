import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BlogPostCard } from "@/components/blog/BlogPostCard";
import {
  getArticlesByCluster,
  getClusterDef,
  loadRegistry,
} from "@/lib/blog/registry";
import { buildPublicPageMetadata } from "@/lib/seo/page-metadata";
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
  return buildPublicPageMetadata({
    title: `${def.title} | XLEAD blog`,
    description: def.description,
    path: `/blog/cluster/${cluster}`,
  });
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
    <main className={styles.pageMain}>
      <Link href="/blog" className={styles.back}>
        ← All articles
      </Link>
      <header className={styles.pageHeader}>
        <h1 className={styles.indexTitle}>{def.title}</h1>
        <p className={styles.indexLead}>{def.description}</p>
      </header>
      <ul className={styles.cardGrid}>
        {posts.map((post) => (
          <li key={post.slug}>
            <BlogPostCard post={post} />
          </li>
        ))}
      </ul>
    </main>
  );
}
