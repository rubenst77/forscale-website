import styles from "./HeroVisual.module.css";

const railItems = [
  { label: "Website", active: true },
  { label: "Operations", active: false },
  { label: "Calendar", active: false },
] as const;

const statusStates = [
  { label: "Lead captured", detail: "From website enquiry" },
  { label: "Workflow started", detail: "Owner assigned automatically" },
  { label: "Meeting confirmed", detail: "Thursday · 10:00" },
] as const;

export function HeroVisual() {
  return (
    <figure className={styles.figure}>
      <div className={styles.halo} aria-hidden />
      <div
        className={styles.surface}
        role="img"
        aria-label="ForScale workspace showing an AI layer routing a website lead into operations and a confirmed meeting."
      >
        <header className={styles.chrome}>
          <span className={styles.traffic} aria-hidden>
            <span />
            <span />
            <span />
          </span>
          <span className={styles.chromeTitle}>ForScale workspace</span>
          <span className={styles.chromeLive}>
            <span className={styles.liveDot} aria-hidden />
            Live
          </span>
        </header>

        <div className={styles.body}>
          <aside className={styles.rail} aria-label="Connected systems">
            {railItems.map((item) => (
              <div
                key={item.label}
                className={`${styles.railItem} ${item.active ? styles.railItemActive : ""}`}
              >
                <span className={styles.railDot} aria-hidden />
                <span>{item.label}</span>
              </div>
            ))}
          </aside>

          <div className={styles.main}>
            <p className={styles.eyebrow}>AI layer</p>
            <p className={styles.prompt}>
              New enquiry: <strong>Request a consultation</strong>
            </p>
            <div className={styles.response}>
              <p className={styles.responseLabel}>Suggested action</p>
              <p className={styles.responseText}>
                Qualify the lead, create the CRM record and offer available meeting
                slots.
              </p>
            </div>
            <button type="button" className={styles.actionBtn} tabIndex={-1}>
              Schedule intro call
            </button>
          </div>
        </div>

        <footer className={styles.statusBar}>
          {statusStates.map((state, index) => (
            <div
              key={state.label}
              className={styles.statusItem}
              style={{ animationDelay: `${index * 8}s` }}
            >
              <span className={styles.statusLabel}>{state.label}</span>
              <span className={styles.statusDetail}>{state.detail}</span>
            </div>
          ))}
        </footer>
      </div>
    </figure>
  );
}
