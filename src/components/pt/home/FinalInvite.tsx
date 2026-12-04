import { home } from "@/content/pt/site";
import { MeetLink } from "../MeetLink";
import styles from "./invite.module.css";

export function FinalInvite() {
  return (
    <section className={styles.final} data-header="dark" aria-labelledby="final-heading">
      <div className={styles.inner}>
        <h2 id="final-heading">{home.finalTitle}</h2>
        <MeetLink />
      </div>
    </section>
  );
}
