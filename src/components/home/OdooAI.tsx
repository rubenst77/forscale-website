import { odooCapabilities } from "@/content/site";
import styles from "./OdooAI.module.css";

export function OdooAI() {
  return (
    <section id="odoo" className={styles.section} aria-labelledby="odoo-heading">
      <div className={`container ${styles.grid}`}>
        <div>
          <h2 id="odoo-heading">Make Odoo work smarter.</h2>
          <p>
            AI sits inside the processes you already run — not as a separate chatbot
            beside the business.
          </p>
        </div>
        <ul className={styles.list}>
          {odooCapabilities.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
