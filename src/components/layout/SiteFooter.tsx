import Link from "next/link";
import { CONTACT_EMAIL } from "@/config/booking";
import { XLEAD_SITE_URL } from "@/lib/seo/constants";
import { hasCaseStudies } from "@/content/work";
import styles from "./SiteFooter.module.css";

export function SiteFooter() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.grid}`}>
        <div>
          <Link href="/" className={styles.brand}>
            ForScale
          </Link>
          <p className={styles.tag}>AI systems for SMEs.</p>
        </div>

        <nav className={styles.links} aria-label="Footer">
          <Link href="/#solutions">Solutions</Link>
          <Link href="/#xlead">XLead</Link>
          {hasCaseStudies() ? <Link href="/work">Work</Link> : null}
          <Link href="/blog">Blog</Link>
          <Link href="/book">Contact</Link>
        </nav>

        <div className={styles.meta}>
          <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
          <a href={XLEAD_SITE_URL} rel="noopener noreferrer" target="_blank">
            xlead.app
          </a>
          <p>ForScale Technologies, LDA</p>
        </div>
      </div>
    </footer>
  );
}
