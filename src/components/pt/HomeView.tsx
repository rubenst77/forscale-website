import Image from "next/image";
import Link from "next/link";
import { caseStudies } from "@/content/work";
import { home, pillarLabels } from "@/content/pt/site";
import { CONTACT_EMAIL } from "@/config/booking";
import { MeetLink } from "./MeetLink";
import { PillarIndex } from "./PillarIndex";
import styles from "./home.module.css";

export function HomeView() {
  const featured = caseStudies[0];

  return (
    <>
      <link
        rel="preload"
        as="image"
        href="/hero-abstract.png"
        imageSrcSet="/hero-abstract.png 1717w, /hero-abstract@2x.png 3434w"
        imageSizes="(max-width: 860px) 100vw, 42vw"
        fetchPriority="high"
      />
      <section className={`container-wide ${styles.hero}`} aria-labelledby="home-heading">
        <div className={styles.copy}>
          <h1 id="home-heading" className={styles.h1}>
            <span>{home.lineOne}</span>
            <span>{home.lineTwo}</span>
          </h1>
          <p className={styles.lead}>{home.lead}</p>
          <div className={styles.actions}>
            <MeetLink />
            <a href="#pilares" className="btn btn-outline">
              {home.secondary}
            </a>
          </div>
        </div>
        <div className={styles.figure}>
          <picture>
            <source
              media="(max-width: 860px)"
              srcSet="/hero-abstract-mobile.png 1080w, /hero-abstract-mobile@2x.png 2160w"
              sizes="100vw"
            />
            <img
              src="/hero-abstract.png"
              srcSet="/hero-abstract.png 1717w, /hero-abstract@2x.png 3434w"
              sizes="(max-width: 860px) 100vw, 42vw"
              alt=""
              width={1600}
              height={1200}
              fetchPriority="high"
              decoding="async"
            />
          </picture>
          <span className={styles.rule} aria-hidden="true" />
        </div>
      </section>

      <section id="pilares" className={`container-wide ${styles.pillars}`} aria-labelledby="pilares-heading">
        <h2 id="pilares-heading" className="sr-only">
          Os três pilares da ForScale
        </h2>
        <PillarIndex />
      </section>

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

      <section className={styles.final} aria-labelledby="final-heading">
        <div className="container-wide">
          <h2 id="final-heading">{home.finalTitle}</h2>
          <p>{home.finalText}</p>
          <div className={styles.actions}>
            <MeetLink />
            <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
          </div>
        </div>
      </section>
    </>
  );
}
