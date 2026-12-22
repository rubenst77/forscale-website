import Link from "next/link";
import theme from "@/components/pt/theme.module.css";
import { getService, home } from "@/content/pt/site";
import { XLeadInterface } from "./demos/XLeadInterface";
import { ArrowRightIcon } from "./icons";
import { XLeadStory } from "./XLeadStory";
import styles from "./commercial.module.css";

export function CommercialChapter() {
  const service = getService("comercial");

  return (
    <section id="capitulo-comercial" className={`${theme.section} ${styles.chapter}`} aria-labelledby="commercial-title">
      <XLeadStory>
        <div className={`${theme.shell} ${styles.grid}`}>
          <div className={styles.intro}>
            <p className={styles.label}>{home.pillars[0].title}</p>
            <h2 id="commercial-title" className={theme.h2} data-reveal="title">
              {service.homeTitle}
            </h2>
            <p className={`${theme.lead} ${styles.lead}`}>{service.homeText}</p>
            <Link href={service.path} className={`${theme.textLink} ${styles.link}`}>
              {service.homeLink}
              <ArrowRightIcon />
            </Link>
          </div>

          <div className={styles.visual}>
            <figure className={styles.sticky}>
              <div className={styles.stage} data-story="stage" aria-hidden="true">
                <div className={styles.camera} data-story="camera">
                  <XLeadInterface />
                </div>
              </div>
              <figcaption className={`${theme.figureNote} ${styles.note}`}>
                <span className="sr-only">
                  Demonstração da XLead: pesquisa de empresas por setor e localização, identificação da função a
                  contactar e dos canais disponíveis, e organização numa lista comercial com o próximo passo.{" "}
                </span>
                {home.commercialNote}
              </figcaption>
            </figure>
          </div>

          <ol className={styles.steps} data-story="steps">
            {home.commercialSteps.map((step) => (
              <li key={step.title}>
                <span className={styles.track} aria-hidden="true">
                  <span data-step-line />
                </span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </XLeadStory>
    </section>
  );
}
