import styles from "./SystemDiagram.module.css";

const flow = ["Website", "AI", "Odoo", "Calendar", "Meeting"] as const;
const satellites = ["Gmail", "WhatsApp", "Documents", "Sales"] as const;

export function SystemDiagram() {
  return (
    <div className={styles.wrap}>
      <p className={styles.caption}>
        A website inquiry becomes a meeting — through AI and Odoo.
      </p>
      <div
        className={styles.diagram}
        role="img"
        aria-label="Website to AI to Odoo to Calendar to Meeting, with Gmail, WhatsApp, Documents and Sales connected to Odoo."
      >
        <ol className={styles.flow}>
          {flow.map((label, index) => (
            <li key={label} className={styles.flowItem}>
              {index > 0 ? <span className={styles.connector} aria-hidden /> : null}
              <span
                className={[
                  styles.node,
                  label === "AI" ? styles.nodeAi : "",
                  label === "Odoo" ? styles.nodeHub : "",
                ]
                  .filter(Boolean)
                  .join(" ")}
              >
                {label}
              </span>
            </li>
          ))}
        </ol>
        <div className={styles.hubStem} aria-hidden />
        <ul className={styles.satellites}>
          {satellites.map((label) => (
            <li key={label} className={styles.satellite}>
              {label}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
