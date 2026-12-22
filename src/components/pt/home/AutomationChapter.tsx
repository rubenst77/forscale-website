import Link from "next/link";
import theme from "@/components/pt/theme.module.css";
import { getService, home } from "@/content/pt/site";
import { ProcessStage } from "./demos/ProcessStage";
import { ArrowRightIcon } from "./icons";
import styles from "./automation.module.css";

export function AutomationChapter() {
  const service = getService("eficiencia-operacional");

  return (
    <section id="capitulo-eficiencia" className={`${theme.section} ${styles.chapter}`} aria-labelledby="automation-title">
      <div className={theme.shell}>
        <div className={`${theme.grid} ${styles.head}`}>
          <p className={styles.label}>{home.pillars[1].title}</p>
          <h2 id="automation-title" className={`${theme.h2} ${styles.title}`} data-reveal="title">
            {service.homeTitle}
          </h2>
          <p className={`${theme.lead} ${styles.lead}`}>{service.homeText}</p>
          <div className={styles.linkCell}>
            <Link href={service.path} className={theme.textLink}>
              {service.homeLink}
              <ArrowRightIcon />
            </Link>
          </div>
        </div>
        <ProcessStage />
      </div>
    </section>
  );
}
