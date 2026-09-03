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
  tone?: "light" | "dark" | "coral";
  align?: "left" | "center";
  headingId?: string;
  className?: string;
  headerClassName?: string;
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
              <span className={styles.eyebrowDot} aria-hidden />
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
        {children}
      </div>
    </section>
  );
}
