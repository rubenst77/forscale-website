import Image from "next/image";
import { studio } from "./studio";
import styles from "./showcase.module.css";

export function ShowcaseMobile() {
  return (
    <div className={styles.phone}>
      <div className={styles.screen}>
        <div className={styles.statusBar}>
          <span>9:41</span>
          <i />
          <b />
        </div>
        <div className={styles.phoneNav}>
          <strong className={styles.wordmark}>{studio.name}</strong>
          <span className={styles.burger} />
        </div>
        <div className={styles.phonePhoto}>
          <Image src="/home/studio-hero.webp" alt="" fill sizes="300px" />
          <span>{studio.kicker}</span>
        </div>
        <b className={styles.phoneTitle}>{studio.headline}</b>
        <span className={styles.phoneButton}>{studio.cta}</span>
        <ul className={styles.phoneList}>
          {studio.projects.map((project) => (
            <li key={project.name}>
              <span className={styles.phoneThumb}>
                <Image src={project.image} alt="" fill sizes="60px" />
              </span>
              <span>
                <strong>{project.name}</strong>
                <small>{project.kind}</small>
              </span>
              <em>→</em>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
