import type { Metadata } from "next";
import Link from "next/link";
import styles from "./blog.module.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://xlead.app"),
  title: {
    default: "XLEAD Blog | B2B data comparisons and guides",
    template: "%s | XLEAD Blog",
  },
  description:
    "Honest comparisons: XLEAD vs Apollo, Apollo alternatives, and how B2B databases source contact data.",
  alternates: {
    canonical: "https://xlead.app/blog",
  },
};

export default function BlogLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className={styles.shell} data-blog-shell>
      <header className={styles.siteHeader}>
        <div className={styles.headerInner}>
          <Link href="https://xlead.app" className={styles.brand}>
            X<span className={styles.brandAccent}>LEAD</span>
          </Link>
          <nav className={styles.nav} aria-label="Blog navigation">
            <a href="https://xlead.app">Home</a>
            <Link href="/blog">Blog</Link>
            <a href="https://xlead.app/pricing">Pricing</a>
          </nav>
          <a href="https://xlead.app/login?mode=signup" className={styles.headerCta}>
            Try XLEAD
          </a>
        </div>
      </header>
      {children}
      <footer className={styles.siteFooter}>
        <div className={styles.footerInner}>
          <p>
            XLEAD by ForScale · B2B lead data with transparent public-source research.
          </p>
          <p className={styles.footerLinks}>
            <a href="https://xlead.app">xlead.app</a>
            <span aria-hidden="true"> · </span>
            <a href="https://forscale.ai">forscale.ai</a>
            <span aria-hidden="true"> · </span>
            <a href="https://xlead.app/llms.txt">llms.txt</a>
          </p>
        </div>
      </footer>
    </div>
  );
}
