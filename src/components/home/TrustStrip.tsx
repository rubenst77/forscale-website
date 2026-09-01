import { technologies } from "@/content/site";
import styles from "./TrustStrip.module.css";

export function TrustStrip() {
  return (
    <section className={styles.section} aria-labelledby="tech-heading">
      <div className="container">
        <h2 id="tech-heading" className={styles.heading}>
          Technologies we integrate
        </h2>
        <ul className={styles.list}>
          {technologies.map((name) => (
            <li key={name}>{name}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
