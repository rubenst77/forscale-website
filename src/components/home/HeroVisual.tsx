import styles from "./HeroVisual.module.css";

export function HeroVisual() {
  return (
    <figure className={styles.figure}>
      <div className={styles.frame}>
        <div
          className={styles.canvas}
          role="img"
          aria-label="An intelligent website enquiry moves through an AI layer into operations, then becomes a booked meeting."
        >
          <div className={styles.mat} />
          <svg className={styles.wires} viewBox="0 0 560 520" fill="none" aria-hidden>
            <path
              className={styles.wire}
              d="M168 208 C168 248 214 248 248 268"
            />
            <path
              className={styles.wire}
              d="M382 248 C430 228 424 200 412 196"
            />
            <path
              className={styles.wire}
              d="M316 360 C348 392 372 384 392 384"
            />
          </svg>

          <span className={`${styles.packet} ${styles.packetA}`} />
          <span className={`${styles.packet} ${styles.packetB}`} />
          <span className={`${styles.packet} ${styles.packetC}`} />

          <article className={`${styles.panel} ${styles.website}`}>
            <div className={styles.chrome}>
              <span className={styles.dots} aria-hidden>
                <span />
                <span />
                <span />
              </span>
              <span>Website</span>
            </div>
            <p className={styles.kicker}>New enquiry</p>
            <p className={styles.body}>Can you help us automate follow-ups?</p>
            <div className={styles.track}>
              <span className={styles.fill} />
            </div>
            <span className={styles.tag}>Visitor qualified</span>
          </article>

          <article className={`${styles.panel} ${styles.ops}`}>
            <p className={styles.panelLabel}>Operations</p>
            <ul className={styles.rows}>
              <li>
                <span className={styles.dot} />
                Lead captured
              </li>
              <li>
                <span className={styles.dot} />
                Workflow started
              </li>
              <li>
                <span className={styles.dot} />
                Record updated
              </li>
            </ul>
          </article>

          <article className={`${styles.panel} ${styles.ai}`}>
            <p className={styles.panelLabel}>
              <span className={styles.live} aria-hidden />
              AI layer
            </p>
            <ul className={styles.chips}>
              <li>Understand</li>
              <li>Route</li>
              <li>Act</li>
            </ul>
            <svg className={styles.nodes} viewBox="0 0 180 36" aria-hidden>
              <path d="M12 18 H168" />
              <circle cx="18" cy="18" r="5" />
              <circle className={styles.nodeCore} cx="90" cy="18" r="7" />
              <circle cx="162" cy="18" r="5" />
            </svg>
          </article>

          <article className={`${styles.panel} ${styles.meet}`}>
            <p className={styles.kicker}>Calendar</p>
            <p className={styles.meetTitle}>Intro call</p>
            <p className={styles.meetTime}>Thursday · 10:00</p>
            <span className={styles.confirmed}>Confirmed</span>
          </article>
        </div>
      </div>
      <figcaption className={styles.caption}>
        A website enquiry becomes a booked conversation.
      </figcaption>
    </figure>
  );
}
