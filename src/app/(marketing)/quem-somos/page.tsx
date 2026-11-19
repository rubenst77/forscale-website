import { aboutPage } from "@/content/pt/site";
import { MeetLink } from "@/components/pt/MeetLink";
import { buildPtMetadata } from "@/lib/seo/pt";
import styles from "@/components/pt/page.module.css";

export const metadata = buildPtMetadata({
  title: aboutPage.title,
  description: aboutPage.description,
  path: "/quem-somos",
});

export default function Page() {
  return (
    <article className={`${styles.measure} ${styles.page}`}>
      <h1 className={styles.h1}>{aboutPage.h1}</h1>
      <p className={styles.lead}>{aboutPage.intro}</p>
      <section className={styles.block}>
        <h2>{aboutPage.missionTitle}</h2>
        <p className={styles.lead}>{aboutPage.mission}</p>
      </section>
      <section className={styles.block}>
        <h2>{aboutPage.workTitle}</h2>
        {aboutPage.principles.map((item) => (
          <section key={item.title} className={styles.block}>
            <h3>{item.title}</h3>
            <p className={styles.lead}>{item.text}</p>
          </section>
        ))}
      </section>
      <div className={styles.actions}>
        <MeetLink>{aboutPage.cta}</MeetLink>
      </div>
    </article>
  );
}
