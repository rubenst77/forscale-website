import Link from "next/link";
import styles from "./blog.module.css";

export default function BlogLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className={styles.shell} data-blog-shell>
      <header className={styles.siteHeader}>
        <div className={styles.headerInner}>
          <Link href="/" className={styles.brand}>
            ForScale<span className={styles.brandDot}>.</span>
          </Link>
          <nav className={styles.nav} aria-label="Blog navigation">
            <Link href="/">Home</Link>
            <Link href="/blog">Blog</Link>
            <a href="https://xlead.app/pricing">XLEAD pricing</a>
          </nav>
          <a href="https://xlead.app" className={styles.headerCta}>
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
          </p>
        </div>
      </footer>
    </div>
  );
}
