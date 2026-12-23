import Link from "next/link";
import theme from "@/components/pt/theme.module.css";
import { getService, home } from "@/content/pt/site";
import { Showcase } from "./demos/Showcase";
import { ArrowRightIcon } from "./icons";
import styles from "./presence.module.css";

export function PresenceChapter() {
  const service = getService("presenca-digital");

  return (
    <section id="capitulo-presenca" className={`${theme.section} ${styles.chapter}`} aria-labelledby="presence-title">
      <div className={`${theme.shell} ${theme.grid} ${styles.head}`}>
        <div className={styles.titleCell}>
          <p className={styles.label}>{home.pillars[2].title}</p>
          <h2 id="presence-title" className={theme.h2} data-reveal="title">
            {service.homeTitle}
          </h2>
        </div>
        <div className={styles.textCell}>
          <p className={theme.lead}>{service.homeText}</p>
          <Link href={service.path} className={`${theme.textLink} ${styles.link}`}>
            {service.homeLink}
            <ArrowRightIcon />
          </Link>
        </div>
      </div>
      <Showcase />
    </section>
  );
}
