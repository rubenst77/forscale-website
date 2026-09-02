import styles from "./HeroVisual.module.css";

export function HeroVisual() {
  return (
    <figure className={styles.figure}>
      <div className={styles.halo} aria-hidden />
      <div
        className={styles.anchor}
        role="img"
        aria-label="AI layer qualifying a website enquiry and confirming a booked meeting."
      >
        <div className={styles.edgeGlow} aria-hidden />

        <article className={styles.insight}>
          <p className={styles.eyebrow}>AI layer</p>
          <p className={styles.prompt}>
            New enquiry: <strong>Request a consultation</strong>
          </p>
          <p className={styles.reply}>
            Qualify the lead, create the CRM record and offer meeting slots.
          </p>
          <span className={styles.action}>Schedule intro call</span>
        </article>

        <article className={styles.outcome}>
          <p className={styles.outcomeLabel}>Outcome</p>
          <p className={styles.outcomeTitle}>Meeting confirmed</p>
          <p className={styles.outcomeTime}>Thursday · 10:00</p>
        </article>

        <div className={styles.metrics} aria-hidden>
          <div className={styles.metric}>
            <span className={styles.metricValue}>2m</span>
            <span className={styles.metricLabel}>Response</span>
          </div>
          <div className={styles.metric}>
            <span className={styles.metricValue}>3</span>
            <span className={styles.metricLabel}>Systems</span>
          </div>
        </div>
      </div>
    </figure>
  );
}
