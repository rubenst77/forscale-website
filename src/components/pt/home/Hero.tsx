import Image from "next/image";
import { MeetLink } from "@/components/pt/MeetLink";
import theme from "@/components/pt/theme.module.css";
import { home } from "@/content/pt/site";
import { ArrowDownIcon, CheckIcon, DocIcon, MailIcon, PeopleIcon } from "./icons";
import styles from "./hero.module.css";

const stepIcons = [MailIcon, DocIcon, PeopleIcon];

export function Hero() {
  return (
    <section className={styles.hero} aria-labelledby="hero-title" data-hero>
      <div className={`${theme.shell} ${styles.layout}`}>
        <div className={styles.copy}>
          <h1 id="hero-title" className={styles.title}>
            <span className={styles.line}>{home.lineOne}</span> <span className={styles.line}>{home.lineTwo}</span>
          </h1>
          <p className={`${theme.lead} ${styles.lead}`}>{home.lead}</p>
          <div className={styles.actions}>
            <MeetLink>{home.primary}</MeetLink>
            <a href="#pilares" className={theme.textLink}>
              {home.secondary}
              <ArrowDownIcon />
            </a>
          </div>
        </div>
      </div>

      <div className={styles.media}>
        <div className={styles.frame}>
          <div className={styles.zoom}>
            <div className={styles.depth} data-depth="photo">
              <Image
                src="/home/hero.webp"
                alt={home.heroImageAlt}
                fill
                sizes="(max-width: 899px) 100vw, 56vw"
                loading="eager"
                fetchPriority="high"
                className={styles.photo}
              />
            </div>
          </div>
        </div>
        <div className={styles.cardWrap} data-depth="card">
          <figure className={styles.card}>
            <figcaption>{home.heroCard.label}</figcaption>
            <ol>
              {home.heroCard.steps.map((step, index) => {
                const StepIcon = stepIcons[index];
                return (
                  <li key={step.title}>
                    <span className={styles.stepIcon}>
                      <StepIcon />
                    </span>
                    <span>
                      <strong>{step.title}</strong>
                      <small>{step.detail}</small>
                    </span>
                    <CheckIcon className={styles.check} />
                  </li>
                );
              })}
            </ol>
          </figure>
        </div>
      </div>
    </section>
  );
}
