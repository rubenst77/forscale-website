import { XLEAD_SITE_URL } from "@/lib/seo/constants";
import styles from "./XLeadProduct.module.css";

export function XLeadProduct() {
  return (
    <section id="xlead" className={styles.section} aria-labelledby="xlead-heading">
      <div className={`container ${styles.grid}`}>
        <div>
          <h2 id="xlead-heading">XLead by ForScale</h2>
          <p>
            Our platform for intelligent lead generation and prospecting. Built
            in-house — evidence that ForScale ships real software, not only
            advisory work.
          </p>
          <a
            href={XLEAD_SITE_URL}
            className="btn btn-outline"
            rel="noopener noreferrer"
            target="_blank"
          >
            Explore XLead
          </a>
        </div>

        <div className={styles.mock} aria-hidden>
          <div className={styles.mockBar}>
            <span>XLEAD</span>
            <span>Search · Export</span>
          </div>
          <div className={styles.mockRow}>
            <b>Company</b>
            <b>Role</b>
            <b>Contact</b>
          </div>
          <div className={styles.mockRow}>
            <i />
            <i />
            <i />
          </div>
          <div className={styles.mockRow}>
            <i />
            <i />
            <i />
          </div>
          <div className={styles.mockRow}>
            <i />
            <i />
            <i />
          </div>
        </div>
      </div>
    </section>
  );
}
