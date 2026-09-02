import { solutions } from "@/content/site";
import styles from "./SolutionsChapters.module.css";

function OdooVisual() {
  return (
    <div className={styles.visual} aria-hidden>
      <p className={styles.visualLabel}>Odoo</p>
      <ul className={styles.rows}>
        <li>
          <span>CRM — new inquiry</span>
          <b>AI</b>
        </li>
        <li>
          <span>Quotation draft</span>
          <b>AI</b>
        </li>
        <li>
          <span>Document filed</span>
        </li>
        <li>
          <span>Follow-up scheduled</span>
        </li>
      </ul>
    </div>
  );
}

function AutomationVisual() {
  return (
    <div className={styles.visual} aria-hidden>
      <ol className={styles.pipeline}>
        <li>Inbox</li>
        <li>AI</li>
        <li>Odoo</li>
        <li>Action</li>
      </ol>
    </div>
  );
}

function WebsiteVisual() {
  return (
    <div className={`${styles.visual} ${styles.browser}`} aria-hidden>
      <div className={styles.chrome}>
        <i />
        <i />
        <i />
      </div>
      <div className={styles.browserBody}>
        <p>Visitor asks for a quote</p>
        <p className={styles.intent}>Intent understood → qualified → sent to Odoo</p>
      </div>
    </div>
  );
}

const visuals = [OdooVisual, AutomationVisual, WebsiteVisual];

export function SolutionsChapters() {
  return (
    <section id="solutions" className={styles.section} aria-labelledby="solutions-heading">
      <div className="container">
        <h2 id="solutions-heading" className={styles.heading}>
          What we build
        </h2>
        <div className={styles.chapters}>
          {solutions.map((item, index) => {
            const Visual = visuals[index];
            return (
              <article
                key={item.id}
                id={item.id === "automation" ? "automation" : undefined}
                className={`${styles.chapter} ${index % 2 === 1 ? styles.flip : ""}`}
              >
                <div className={styles.copy}>
                  <p className={`mono ${styles.index}`}>{item.index}</p>
                  <h3>{item.title}</h3>
                  <p className={styles.text}>{item.text}</p>
                </div>
                <Visual />
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
