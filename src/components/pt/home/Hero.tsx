"use client";

import { animate, motion, useMotionValueEvent, useScroll, useTransform, type MotionValue } from "motion/react";
import { useLayoutEffect, useRef, type PointerEvent } from "react";
import { home } from "@/content/pt/site";
import { MeetLink } from "../MeetLink";
import { BrandGeometry } from "./BrandGeometry";
import { useMotionMode } from "./useMotionMode";
import styles from "./hero.module.css";

function reveal(nodes: Array<HTMLElement | null>, step: number) {
  const items = nodes.filter((node): node is HTMLElement => Boolean(node));
  items.forEach((node) => {
    node.style.transform = "translateY(110%)";
  });
  return items.map((node, index) =>
    animate(node, { transform: "translateY(0%)" }, { duration: 0.9, delay: step * index, ease: [0.16, 1, 0.3, 1] }),
  );
}

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const words = useRef<Array<HTMLElement | null>>([]);
  const lead = useRef<HTMLParagraphElement>(null);
  const action = useRef<HTMLDivElement>(null);
  const mode = useMotionMode();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const copyOpacity = useTransform(scrollYProgress, [0, 0.62], [1, 0]);
  const copyY = useTransform(scrollYProgress, [0, 0.62], ["0%", "-10%"]);
  const portal = useTransform(scrollYProgress, [0.42, 1], [0.6, 16]);
  const scrub = mode === "scrub";
  const firstLine = home.lineOne.split(" ");
  const secondLine = home.lineTwo.split(" ");

  useMotionValueEvent(scrollYProgress, "change", (value) => {
    const section = ref.current;
    if (!section || mode !== "scrub") return;
    const active = value > 0.46 ? "true" : "false";
    if (section.dataset.headerActive === active) return;
    section.dataset.headerActive = active;
    window.dispatchEvent(new Event("fs-surface"));
  });

  useLayoutEffect(() => {
    const nodes = words.current.filter((node): node is HTMLElement => node !== null);
    const extras: HTMLElement[] = [];
    if (lead.current) extras.push(lead.current);
    if (action.current) extras.push(action.current);
    if (mode === "static") {
      nodes.forEach((node) => {
        node.style.transform = "";
      });
      extras.forEach((node) => {
        node.style.opacity = "";
        node.style.transform = "";
      });
      return;
    }
    const wordAnimations = reveal(nodes, 0.07);
    extras.forEach((node) => {
      node.style.opacity = "0";
      node.style.transform = "translateY(16px)";
    });
    const extraAnimations = extras.map((node, index) =>
      animate(
        node,
        { opacity: 1, transform: "translateY(0px)" },
        { duration: 0.7, delay: 0.42 + index * 0.1, ease: [0.16, 1, 0.3, 1] },
      ),
    );
    return () => {
      [...wordAnimations, ...extraAnimations].forEach((item) => item.stop());
    };
  }, [mode]);

  const tilt = (event: PointerEvent<HTMLDivElement>) => {
    if (mode === "static") return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    event.currentTarget.style.setProperty("--tilt-x", `${(-y * 7).toFixed(2)}deg`);
    event.currentTarget.style.setProperty("--tilt-y", `${(x * 8).toFixed(2)}deg`);
  };

  return (
    <section
      ref={ref}
      className={styles.hero}
      aria-labelledby="home-heading"
      data-header={scrub ? "dark" : undefined}
      data-header-active="false"
    >
      <div className={styles.sticky}>
        <motion.div className={styles.copy} style={scrub ? { opacity: copyOpacity, y: copyY } : undefined}>
          <h1 id="home-heading" className={styles.title}>
            <span className={styles.line}>
              {firstLine.map((word, index) => (
                <span key={word} className={styles.word}>
                  <span ref={(node) => { words.current[index] = node; }}>{word}</span>
                </span>
              ))}
            </span>
            <span className={styles.line}>
              {secondLine.map((word, index) => (
                <span key={word} className={styles.word}>
                  <span ref={(node) => { words.current[firstLine.length + index] = node; }}>{word}</span>
                </span>
              ))}
            </span>
          </h1>
          <p ref={lead}>{home.lead}</p>
          <div ref={action}>
            <MeetLink>{home.primary}</MeetLink>
          </div>
        </motion.div>
        <div className={styles.stage} onPointerMove={tilt} onPointerLeave={(event) => event.currentTarget.removeAttribute("style")}>
          <BrandGeometry className={styles.geometry} />
        </div>
        <Portal scrub={scrub} scale={portal} />
        <p className={styles.hint} aria-hidden="true">
          <span>Scroll</span>
          <i />
        </p>
      </div>
    </section>
  );
}

function Portal({ scrub, scale }: { scrub: boolean; scale: MotionValue<number> }) {
  if (!scrub) return null;
  return <motion.div aria-hidden="true" className={styles.portal} style={{ scale }} />;
}
