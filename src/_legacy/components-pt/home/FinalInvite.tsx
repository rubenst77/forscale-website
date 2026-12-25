import Image from "next/image";
import { MeetLink } from "@/components/pt/MeetLink";
import theme from "@/components/pt/theme.module.css";
import { CONTACT_EMAIL } from "@/config/booking";
import { home } from "@/content/pt/site";
import styles from "./invite.module.css";

export function FinalInvite() {
  return (
    <section className={styles.invite} aria-labelledby="invite-title">
      <div className={`${theme.shell} ${theme.grid} ${styles.grid}`}>
        <div className={styles.copy}>
          <h2 id="invite-title" className={`${theme.h2} ${styles.title}`} data-reveal="title">
            {home.finalTitle}
          </h2>
          <p className={styles.text}>{home.finalText}</p>
          <div className={styles.actions}>
            <MeetLink inverse>{home.finalCta}</MeetLink>
          </div>
          <p className={styles.mail}>
            Ou escreva-nos para <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
          </p>
        </div>
      </div>
      <div className={styles.media} data-reveal="invite">
        <Image src="/home/convite.webp" alt={home.inviteImageAlt} fill sizes="(max-width: 899px) 100vw, 42vw" />
      </div>
    </section>
  );
}
