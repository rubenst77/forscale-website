"use client";

import { motion, useReducedMotion } from "motion/react";
import { MagneticCta } from "@/components/motion/MagneticCta";
import { Reveal } from "@/components/motion/Reveal";
import { SectionShell } from "@/components/motion/SectionShell";
import { xlead } from "@/content/home";
import { slideFromLeft, slideFromRight, staggerParent } from "@/lib/motion/variants";
import { XLEAD_SITE_URL } from "@/lib/seo/constants";
import styles from "./XLeadProduct.module.css";

export function XLeadProduct() {
  const reduce = useReducedMotion();

  return (
    <SectionShell
      id="xlead"
      eyebrow={xlead.eyebrow}
      titleLines={[...xlead.titleLines]}
      headingId="xlead-heading"
    >
      <div className={styles.layout}>
        <div className={styles.copy}>
          <Reveal as="p" className={styles.secondary} variants={slideFromLeft}>
            {xlead.secondary}
          </Reveal>
          <Reveal as="p" className={styles.sub} delay={0.05}>
            {xlead.sub}
          </Reveal>

          <motion.ol
            className={styles.steps}
            variants={reduce ? undefined : staggerParent(0.12, 0.1)}
            initial={reduce ? undefined : "hidden"}
            whileInView={reduce ? undefined : "visible"}
            viewport={{ once: true, margin: "-12% 0px" }}
          >
            {xlead.steps.map((step) => (
              <motion.li
                key={step.id}
                className={styles.step}
                variants={reduce ? undefined : slideFromLeft}
              >
                <span className={styles.stepLabel}>{step.label}</span>
                <span className={styles.stepTitle}>{step.title}</span>
                <span className={styles.stepFields}>
                  {step.fields.map((field) => (
                    <span key={field} className={styles.fieldChip}>
                      {field}
                    </span>
                  ))}
                </span>
              </motion.li>
            ))}
          </motion.ol>

          <Reveal className={styles.ctaWrap} delay={0.1}>
            <MagneticCta>
              <a
                href={XLEAD_SITE_URL}
                className="btn btn-book"
                rel="noopener noreferrer"
                target="_blank"
              >
                {xlead.cta}
              </a>
            </MagneticCta>
          </Reveal>
        </div>

        <Reveal className={styles.reserved} delay={0.15} variants={slideFromRight}>
          <div className={styles.reservedInner} aria-hidden>
            <span className={styles.wordmark}>XLead</span>
            <span className={styles.byline}>by ForScale</span>
          </div>
        </Reveal>
      </div>
    </SectionShell>
  );
}
