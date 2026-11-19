import { bookHref } from "@/lib/contact/validate";
import type { ServiceCopy } from "@/content/pt/site";
import { MeetLink } from "./MeetLink";
import { MethodList } from "./MethodList";
import { CommercialDemo, EfficiencyDemo, PresenceDemo } from "./ServiceDemos";
import styles from "./page.module.css";

export function ServiceView({ service }: { service: ServiceCopy }) {
  return (
    <article className={`container-wide ${styles.page}`}>
      <header>
        <p className={styles.kicker}>
          {service.index} · {service.navLabel}
        </p>
        <h1 className={styles.h1}>{service.h1}</h1>
        <p className={styles.lead}>{service.intro}</p>
        <div className={styles.actions}>
          <MeetLink href={bookHref(service.id)} />
        </div>
      </header>

      <div className={styles.block}>
        {service.sections.map((section) => (
          <section key={section.index} className={styles.section}>
            <span className={styles.index}>{section.index}</span>
            <div>
              <h2>{section.title}</h2>
              <p>{section.body}</p>
            </div>
          </section>
        ))}
      </div>

      <section className={styles.block}>
        <h2>Onde podemos intervir</h2>
        <ul className={styles.where}>
          {service.where.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <section className={styles.block}>
        {service.id === "comercial" ? <CommercialDemo /> : null}
        {service.id === "eficiencia-operacional" ? <EfficiencyDemo /> : null}
        {service.id === "presenca-digital" ? <PresenceDemo /> : null}
      </section>

      {service.xlead ? (
        <section className={`${styles.block} ${styles.prose}`}>
          <h2>{service.xlead.title}</h2>
          <p>{service.xlead.body}</p>
          <a className={styles.link} href="https://xlead.app/" target="_blank" rel="noopener noreferrer">
            Conhecer a XLead <span aria-hidden="true">↗</span>
            <span className="sr-only"> (abre noutro separador)</span>
          </a>
        </section>
      ) : null}

      {service.method ? <MethodList title={service.method.title} steps={service.method.steps} /> : null}

      {service.follow.length > 0 ? (
        <section className={`${styles.block} ${styles.prose}`}>
          {service.followTitle ? <h2>{service.followTitle}</h2> : null}
          {service.follow.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </section>
      ) : null}

      {service.related ? (
        <p>
          <a className={styles.link} href={service.related.href}>
            {service.related.label}
          </a>
        </p>
      ) : null}

      <section className={styles.close}>
        <h2>{service.closeTitle}</h2>
        <p className={styles.lead}>{service.closeText}</p>
        <div className={styles.actions}>
          <MeetLink href={bookHref(service.id)} />
        </div>
      </section>
    </article>
  );
}
