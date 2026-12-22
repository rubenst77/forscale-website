import Image from "next/image";
import { studio } from "./studio";
import styles from "./showcase.module.css";

export function ShowcaseDesktop() {
  return (
    <div className={styles.browser}>
      <div>
        <div className={styles.chrome}>
          <i />
          <i />
          <i />
          <span>{studio.name}</span>
        </div>
        <div className={styles.siteNav}>
          <strong className={styles.wordmark}>{studio.name}</strong>
          <span className={styles.links}>
            {studio.nav.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </span>
          <span className={styles.siteButton}>{studio.cta}</span>
        </div>
        <div className={styles.siteHero}>
          <div>
            <small>{studio.kicker}</small>
            <b>{studio.headline}</b>
            <p>{studio.intro}</p>
            <u>Ver projetos →</u>
          </div>
          <div className={styles.heroPhoto}>
            <Image src="/home/studio-hero.webp" alt="" fill sizes="(max-width: 899px) 70vw, 36vw" />
          </div>
        </div>
        <div className={styles.strip}>
          {studio.projects.map((project) => (
            <div key={project.name}>
              <div className={styles.thumb}>
                <Image src={project.image} alt="" fill sizes="(max-width: 899px) 40vw, 20vw" />
              </div>
              <span>
                <strong>{project.name}</strong>
                <small>{project.kind}</small>
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
