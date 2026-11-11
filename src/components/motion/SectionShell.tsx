import type { ReactNode } from "react";
import { AnimatedHeadline } from "./AnimatedHeadline";
import { Reveal } from "./Reveal";
import styles from "./SectionShell.module.css";

type SectionShellProps = {
  id?: string;
  eyebrow?: string;
  titleLines: ReactNode[];
  sub?: ReactNode;
  children?: ReactNode;
  tone?: "light" | "dark" | "coral" | "wash" | "coralSolid";
  align?: "left" | "center";
  headingId?: string;
  className?: string;
  headerClassName?: string;
  demoNotice?: boolean;
};

export function SectionShell({
  id,
  eyebrow,
  titleLines,
  sub,
  children,
  tone = "light",
  align = "left",
  headingId,
  className,
  headerClassName,
  demoNotice = false,
}: SectionShellProps) {
  return (
    <section
      id={id}
      className={`${styles.section} ${styles[tone]} ${styles[align]} ${className ?? ""}`}
      aria-labelledby={headingId}
    >
      <div className="container-wide">
        <div className={`${styles.header} ${headerClassName ?? ""}`}>
          {eyebrow ? (
            <Reveal className={styles.eyebrow} as="span">
              {eyebrow}
            </Reveal>
          ) : null}
          <AnimatedHeadline
            as="h2"
            id={headingId}
            className={styles.title}
            lines={titleLines}
          />
          {sub ? (
            <Reveal className={styles.sub} as="p" delay={0.1}>
              {sub}
            </Reveal>
          ) : null}
        </div>
        {demoNotice ? <p className="demo-notice" lang="pt-PT">Exemplo ilustrativo com dados fictícios. Não representa um cliente ou um resultado medido.</p> : null}
        {children}
      </div>
    </section>
  );
}
