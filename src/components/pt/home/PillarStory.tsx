"use client";

import Link from "next/link";
import { motion, useMotionValueEvent, useScroll, useTransform, type MotionValue } from "motion/react";
import { useRef, useState, type MouseEvent, type ReactNode } from "react";
import { getService, home } from "@/content/pt/site";
import { OperationsScene } from "./scenes/OperationsScene";
import { WebsiteScene } from "./scenes/WebsiteScene";
import { XLeadScene } from "./scenes/XLeadScene";
import { useMotionMode, type MotionMode } from "./useMotionMode";
import styles from "./story.module.css";

const ranges = [
  [0, 0.34],
  [0.34, 0.67],
  [0.67, 1],
] as const;

export function PillarStory() {
  const ref = useRef<HTMLElement>(null);
  const mode = useMotionMode();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const shows = [
    useTransform(scrollYProgress, [0, 0.28, 0.34], [1, 1, 0]),
    useTransform(scrollYProgress, [0.28, 0.34, 0.61, 0.67], [0, 1, 1, 0]),
    useTransform(scrollYProgress, [0.61, 0.67, 1], [0, 1, 1]),
  ];
  const [active, setActive] = useState(0);

  useMotionValueEvent(scrollYProgress, "change", (value) => {
    if (mode !== "scrub") return;
    const next = value < 0.34 ? 0 : value < 0.67 ? 1 : 2;
    setActive((current) => (current === next ? current : next));
  });

  const jump = (event: MouseEvent<HTMLAnchorElement>, progress: number) => {
    if (mode !== "scrub" || !ref.current) return;
    event.preventDefault();
    const start = window.scrollY + ref.current.getBoundingClientRect().top;
    const distance = ref.current.offsetHeight - window.innerHeight;
    window.scrollTo({ top: start + distance * progress, behavior: "smooth" });
  };

  return (
    <section ref={ref} id="pilares" className={styles.story} data-header="dark" aria-label={home.pillars}>
      <div className={styles.sticky}>
        <nav className={styles.jumps} aria-label="Capítulos">
          {home.chapters.map((chapter, index) => (
            <a
              key={chapter.anchor}
              href={`#${chapter.anchor}`}
              aria-current={mode === "scrub" && active === index ? "true" : undefined}
              onClick={(event) => jump(event, ranges[index][0])}
            >
              0{index + 1}
            </a>
          ))}
        </nav>
        {home.chapters.map((chapter, index) => {
          const service = getService(chapter.service);
          const Scene = index === 0 ? XLeadScene : index === 1 ? OperationsScene : WebsiteScene;
          return (
            <Chapter
              key={chapter.anchor}
              id={chapter.anchor}
              mode={mode}
              show={shows[index]}
              hidden={mode === "scrub" && active !== index}
            >
              <div className={styles.copy}>
                <p className={styles.index}>
                  {service.index}
                  <span> / 03</span>
                </p>
                <p className={styles.kicker}>{chapter.label}</p>
                <h2 id={`${chapter.anchor}-heading`}>{service.homeTitle}</h2>
                <p className={styles.body}>{service.homeText}</p>
                <Link className={styles.link} href={service.path}>
                  {service.homeLink}
                  <span aria-hidden="true">↗</span>
                </Link>
              </div>
              <div className={styles.visual}>
                <Scene scroll={scrollYProgress} mode={mode} />
              </div>
            </Chapter>
          );
        })}
      </div>
    </section>
  );
}

function Chapter({
  id,
  mode,
  show,
  hidden,
  children,
}: {
  id: string;
  mode: MotionMode;
  show: MotionValue<number>;
  hidden: boolean;
  children: ReactNode;
}) {
  return (
    <motion.article
      id={id}
      className={styles.chapter}
      style={mode === "scrub" ? { opacity: show, pointerEvents: hidden ? "none" : "auto" } : undefined}
      aria-hidden={hidden || undefined}
      inert={hidden || undefined}
    >
      {children}
    </motion.article>
  );
}
