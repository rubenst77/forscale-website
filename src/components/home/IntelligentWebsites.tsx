import { websiteCapabilities } from "@/content/site";
import styles from "./IntelligentWebsites.module.css";

export function IntelligentWebsites() {
  return (
    <section id="websites" className={styles.section} aria-labelledby="websites-heading">
      <div className={`container ${styles.grid}`}>
        <div className={styles.frame} aria-hidden>
          <div className={styles.chrome}>
            <span />
            <span />
            <span />
            <p>yoursite.com</p>
          </div>
          <div className={styles.screen}>
            <p className={styles.visitor}>I need a quote for 40 units next month.</p>
            <p className={styles.system}>
              Intent: quotation
              <br />
              Next: qualify → write to Odoo → offer a meeting
            </p>
          </div>
        </div>
        <div>
          <h2 id="websites-heading">Websites that do more than look good.</h2>
          <p>
            The site is a working front door: it understands the visitor, qualifies
            the request and connects to the systems behind the business.
          </p>
          <ul>
            {websiteCapabilities.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
