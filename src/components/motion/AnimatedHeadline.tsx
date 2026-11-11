import type { ElementType, ReactNode } from "react";
import styles from "./AnimatedHeadline.module.css";

type AnimatedHeadlineProps = {
  lines: ReactNode[];
  as?: ElementType;
  className?: string;
  lineClassName?: string;
  stagger?: number;
  delayChildren?: number;
  id?: string;
};

export function AnimatedHeadline({
  lines,
  as = "h2",
  className,
  lineClassName,
  id,
}: AnimatedHeadlineProps) {
  const Tag = as;
  return (
    <Tag id={id} className={className}>
      {lines.map((line, i) => (
        <span key={i} className={`${styles.line} ${lineClassName ?? ""}`}>
          {line}{" "}
        </span>
      ))}
    </Tag>
  );
}
