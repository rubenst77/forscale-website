"use client";

import Link from "next/link";
import Image from "next/image";
import { ForScaleMark } from "@/components/brand/ForScaleMark";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useRef } from "react";
import { home, getService, type ServiceCopy } from "@/content/pt/site";
import { MeetLink } from "./MeetLink";
import styles from "./fold.module.css";

function Opening() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const drift = useTransform(scrollYProgress, [0, 0.7], ["0%", "-3%"]);
  const draw = useTransform(scrollYProgress, [0.03, 0.68], [0, 1]);

  return (
    <section ref={ref} className={styles.opening} aria-labelledby="home-heading">
      <div className={styles.heroSticky}>
        <motion.picture className={styles.figure} style={{ y: drift }}>
          <source media="(max-width: 980px)" sizes="100vw"
            srcSet="/hero-abstract-mobile.webp 1080w, /hero-abstract-mobile@2x.webp 2160w" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/hero-abstract.webp"
            srcSet="/hero-abstract.webp 1717w, /hero-abstract@2x.webp 3434w"
            sizes="76vw" width={1717} height={916} alt="" loading="eager" fetchPriority="high" />
        </motion.picture>
        <svg className={styles.foldLine} viewBox="0 0 1000 650" preserveAspectRatio="none" aria-hidden="true">
          <motion.path style={{ pathLength: draw, opacity: draw }} d="M835 310 C890 410 732 424 676 474 S560 589 560 650" />
        </svg>
        <div className={styles.heroCopy}>
          <h1 id="home-heading">{home.lineOne}<br />{home.lineTwo}</h1>
          <p>{home.lead}</p>
          <MeetLink>{home.primary}</MeetLink>
        </div>
      </div>
    </section>
  );
}

function Reveal({ progress, start, children }: {
  progress: MotionValue<number>;
  start: number;
  children: React.ReactNode;
}) {
  const opacity = useTransform(progress, [start, start + 0.22], [0.35, 1]);
  const y = useTransform(progress, [start, start + 0.22], [7, 0]);
  return <motion.div className={styles.reveal} style={{ opacity, y }}>{children}</motion.div>;
}

function XLeadScene({ progress }: { progress: MotionValue<number> }) {
  const horizon = useTransform(progress, [0, 1], ["-7%", "3%"]);
  const sweep = useTransform(progress, [0.12, 0.84], ["0%", "200%"]);
  return (
    <div className={styles.xlead}>
      <motion.div aria-hidden="true" className={styles.horizon} style={{ y: horizon }}>
        <Image src="/xlead-product.webp" alt="" fill sizes="(max-width: 700px) 78vw, 540px" />
      </motion.div>
      <strong className={styles.product}>{home.xlead.name}<span aria-hidden="true">.</span></strong>
      <div className={styles.pipeline}>
        <motion.i aria-hidden="true" className={styles.selection} style={{ x: sweep }} />
        {home.xlead.stages.map((label, index) => (
          <Reveal key={label} progress={progress} start={index * 0.22}>
            <span>{label}</span>
          </Reveal>
        ))}
      </div>
    </div>
  );
}

function AgentScene({ progress }: { progress: MotionValue<number> }) {
  const input = useTransform(progress, [0, 0.46], [0.05, 1]);
  const outputOffset = useTransform(progress, [0.4, 0.8], [-1, 0]);
  const paths = [
    "M0 24 H42 C78 24 67 104 107 104 H120",
    "M0 104 H120",
    "M0 184 H42 C78 184 67 104 107 104 H120",
  ];
  return (
    <div className={styles.network}>
      <strong className={styles.agent}>{home.agent.name}</strong>
      <div className={styles.circuit}>
        <div className={styles.sources}>{home.agent.sources.map(label => <span key={label}>{label}</span>)}</div>
        <svg viewBox="0 0 240 208" preserveAspectRatio="none" aria-hidden="true">
          {paths.map(path => (
            <g key={path}>
              <path className={styles.wire} d={path} />
              <motion.path d={path} style={{ pathLength: input }} />
              <g transform="translate(240 0) scale(-1 1)">
                <path className={styles.wire} d={path} />
                <motion.path pathLength={1} d={path} strokeDasharray="1 1" style={{ strokeDashoffset: outputOffset }} />
              </g>
            </g>
          ))}
          <circle cx="120" cy="104" r="6" />
        </svg>
        <div className={styles.outputs}>{home.agent.actions.map((label, index) =>
          <Reveal key={label} progress={progress} start={0.38 + index * 0.13}><span>{label}</span></Reveal>
        )}</div>
      </div>
    </div>
  );
}

function WebsiteScene({ progress }: { progress: MotionValue<number> }) {
  const width = useTransform(progress, [0.28, 0.92], ["96%", "49%"]);
  return (
    <div className={styles.studio} aria-hidden="true">
      <motion.div className={styles.browser} style={{ width }}>
        <div className={styles.windowBar}><i /><i /><i /></div>
        <div className={styles.miniSite}>
          <div className={styles.miniNav}><b>ForScale</b><i /></div>
          <ForScaleMark className={styles.posterMark} />
          <strong>{home.lineOne}<br />{home.lineTwo}</strong>
        </div>
      </motion.div>
    </div>
  );
}

type ChapterCopy = (typeof home.chapters)[number];

function Chapter({ service, chapter }: { service: ServiceCopy; chapter: ChapterCopy }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 86%", "end 68%"] });
  const commercial = service.id === "comercial";
  const operations = service.id === "eficiencia-operacional";
  return (
    <section id={chapter.anchor} ref={ref} data-header={commercial ? "plum" : operations ? "ink" : undefined}
      className={`${styles.chapter} ${commercial ? styles.plum : operations ? styles.ink : styles.paper}`} aria-labelledby={`${chapter.anchor}-heading`}>
      <div className={`container-wide ${styles.spread}`}>
        <div className={styles.chapterCopy}>
          <p className={styles.label}><span>{service.index}</span>{chapter.label}</p>
          <h2 id={`${chapter.anchor}-heading`}>{service.homeTitle}</h2>
          <p className={styles.body}>{service.homeText}</p>
          <Link className={styles.detailLink} href={service.path}>{service.homeLink}<span aria-hidden="true">↗</span></Link>
        </div>
        <div className={styles.art}>
          {commercial ? <XLeadScene progress={scrollYProgress} /> : operations ? <AgentScene progress={scrollYProgress} /> : <WebsiteScene progress={scrollYProgress} />}
        </div>
      </div>
    </section>
  );
}

function Method() {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 62%"] });
  return (
    <section className={styles.method} aria-labelledby="method-heading">
      <div className={`container-wide ${styles.methodGrid}`}>
        <div className={styles.methodIntro}>
          <h2 id="method-heading">{home.methodTitle}</h2>
          <svg viewBox="0 0 170 155" className={styles.methodMark} aria-hidden="true">
            {[0, 1, 2].map(n => <motion.path key={n} d={`M8 ${12 + n * 30} H${155 - n * 32} V146`} style={{ pathLength: scrollYProgress }} />)}
          </svg>
        </div>
        <div className={styles.timeline}>
          <motion.i aria-hidden="true" style={{ scaleY: scrollYProgress }} />
          <ol ref={ref}>{home.steps.map((step, index) =>
            <li key={step.title}><span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
              <div><h3>{step.title}</h3><p>{step.text}</p></div>
            </li>)}</ol>
        </div>
      </div>
    </section>
  );
}

export function HomeSequence() {
  return (
    <>
      <Opening />
      <section className={styles.index} id="pilares" aria-labelledby="pillars-heading">
        <div className={`container-wide ${styles.indexRow}`}>
          <h2 id="pillars-heading">{home.pillars}</h2>
          <nav aria-labelledby="pillars-heading">{home.chapters.map(chapter =>
            <a key={chapter.anchor} href={`#${chapter.anchor}`}><small>{getService(chapter.service).index}</small>{chapter.label}<span aria-hidden="true">↘</span></a>)}</nav>
        </div>
      </section>
      {home.chapters.map(chapter => <Chapter key={chapter.anchor} chapter={chapter} service={getService(chapter.service)} />)}
      <Method />
    </>
  );
}

