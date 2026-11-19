import Image from "next/image";
import Link from "next/link";
import { caseStudies } from "@/content/work";
import { home, pillarLabels } from "@/content/pt/site";
import { HomeSequence } from "./HomeSequence";
import { MeetLink } from "./MeetLink";
import styles from "./home.module.css";

export function HomeView() {
  const featured = caseStudies[0];

  return (
    <>
      <HomeSequence />

      {featured ? (
        <section className={`container-wide ${styles.proof}`} aria-labelledby="proof-heading">
          <Image src={featured.image.src} alt={featured.image.alt} width={1600} height={1000} style={{ width: "100%", height: "auto" }} />
          <div>
            <p className={styles.kicker}>{home.proofTitle}</p>
            <h2 id="proof-heading">
              <Link href={`/portfolio/${featured.slug}`}>{featured.title}</Link>
            </h2>
            <p className={styles.client}>
              {featured.client} · {pillarLabels[featured.pillar]}
            </p>
            <p className={styles.lead}>{featured.delivered}</p>
            <p className={styles.lead}>{featured.change}</p>
            {featured.testimonial ? (
              <blockquote className={styles.quote}>
                <p>{featured.testimonial.quote}</p>
                <footer>
                  {featured.testimonial.name}, {featured.testimonial.role}
                </footer>
              </blockquote>
            ) : null}
            <div className={styles.actions}>
              <Link href="/portfolio">{home.proofLink}</Link>
            </div>
          </div>
        </section>
      ) : null}

      <section className={styles.final} data-header="plum" aria-labelledby="final-heading">
        <div className="container-wide">
          <h2 id="final-heading">{home.finalTitle}</h2>
          <div className={styles.actions}>
            <MeetLink />
          </div>
        </div>
      </section>
    </>
  );
}
