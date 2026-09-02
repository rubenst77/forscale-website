import styles from "./HeroVisual.module.css";

export function HeroVisual() {
  return (
    <figure className={styles.figure}>
      <div
        className={styles.stage}
        role="img"
        aria-label="A website lead flows through AI processing into business operations and a confirmed meeting outcome."
      >
        <div className={styles.halo} aria-hidden />

        <svg className={styles.rail} viewBox="0 0 620 500" fill="none" aria-hidden>
          <defs>
            <linearGradient id="railGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="rgba(30,138,99,0.15)" />
              <stop offset="50%" stopColor="rgba(30,138,99,0.45)" />
              <stop offset="100%" stopColor="rgba(30,138,99,0.2)" />
            </linearGradient>
          </defs>
          <path className={styles.railPath} d="M108 118 C108 168 168 188 210 210" />
          <path className={styles.railPath} d="M410 118 C360 150 320 178 278 210" />
          <path className={styles.railPath} d="M310 318 C350 360 400 388 468 418" />
        </svg>

        <span className={`${styles.signal} ${styles.signalA}`} aria-hidden />
        <span className={`${styles.signal} ${styles.signalB}`} aria-hidden />
        <span className={`${styles.signal} ${styles.signalC}`} aria-hidden />

        <article className={`${styles.card} ${styles.input}`}>
          <header className={styles.cardHead}>
            <span className={styles.badge}>Input</span>
            <span className={styles.cardTitle}>Website lead</span>
          </header>
          <div className={styles.field}>
            <span className={styles.fieldLabel}>Enquiry</span>
            <span className={styles.fieldValue}>Request a consultation</span>
          </div>
          <div className={styles.meter}>
            <span className={styles.meterFill} />
          </div>
          <footer className={styles.cardFoot}>Qualified · 2 min ago</footer>
        </article>

        <article className={`${styles.card} ${styles.engine}`}>
          <header className={styles.cardHead}>
            <span className={`${styles.badge} ${styles.badgeLive}`}>
              <span className={styles.liveDot} aria-hidden />
              AI layer
            </span>
          </header>
          <ol className={styles.steps}>
            <li className={styles.stepActive}>Understand intent</li>
            <li>Route to workflow</li>
            <li>Trigger action</li>
          </ol>
          <div className={styles.orbit} aria-hidden>
            <span />
            <span />
            <span />
          </div>
        </article>

        <article className={`${styles.card} ${styles.ops}`}>
          <header className={styles.cardHead}>
            <span className={styles.badge}>Operations</span>
            <span className={styles.cardTitle}>CRM record</span>
          </header>
          <ul className={styles.checklist}>
            <li>Lead created</li>
            <li>Owner assigned</li>
            <li>Follow-up queued</li>
          </ul>
        </article>

        <article className={`${styles.card} ${styles.outcome}`}>
          <header className={styles.cardHead}>
            <span className={styles.badge}>Outcome</span>
            <span className={styles.cardTitle}>Meeting booked</span>
          </header>
          <p className={styles.outcomeWhen}>Thursday · 10:00</p>
          <span className={styles.outcomeTag}>Confirmed</span>
        </article>

        <div className={styles.legend} aria-hidden>
          <span>Input</span>
          <span className={styles.legendLine} />
          <span>Process</span>
          <span className={styles.legendLine} />
          <span>Act</span>
          <span className={styles.legendLine} />
          <span>Result</span>
        </div>
      </div>
    </figure>
  );
}
