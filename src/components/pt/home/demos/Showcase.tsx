"use client";

import { useRef } from "react";
import theme from "@/components/pt/theme.module.css";
import { home } from "@/content/pt/site";
import { FULL, gsap, isPast, SIMPLE, useGSAP } from "../motion/gsap";
import { ShowcaseApp } from "./ShowcaseApp";
import { ShowcaseDesktop } from "./ShowcaseDesktop";
import { ShowcaseMobile } from "./ShowcaseMobile";
import { studioFont } from "./studio";
import styles from "./showcase.module.css";

export function Showcase() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      const [stage] = q<HTMLElement>("[data-stage]");
      const [desktop] = q<HTMLElement>("[data-desktop]");
      const [mobile] = q<HTMLElement>("[data-mobile]");
      const [app] = q<HTMLElement>("[data-app]");
      const mm = gsap.matchMedia();

      mm.add(FULL, () => {
        const timeline = gsap.timeline({
          defaults: { ease: "power2.inOut" },
          scrollTrigger: { trigger: stage, start: "top 90%", end: "top 30%", scrub: 0.3 },
        });
        timeline
          .fromTo(
            desktop,
            { clipPath: "inset(12% 8% 12% 8%)", xPercent: 12 },
            { clipPath: "inset(-12% -12% -12% -12%)", duration: 35 },
            0,
          )
          .to(desktop, { xPercent: 0, duration: 25 }, 35)
          .fromTo(mobile, { y: 160, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 30 }, 45)
          .fromTo(app, { y: 48, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 25 }, 70);
      });

      mm.add(SIMPLE, () => {
        const once = (element: Element) => ({ trigger: element, start: "top 85%", once: true });
        if (!isPast(desktop, 0.85)) {
          gsap.fromTo(
            desktop,
            { clipPath: "inset(12% 8% 12% 8%)" },
            { clipPath: "inset(-12% -12% -12% -12%)", duration: 0.7, ease: "power3.out", scrollTrigger: once(desktop), clearProps: "clipPath" },
          );
        }
        if (!isPast(mobile, 0.85)) {
          gsap.from(mobile, { y: 32, opacity: 0, duration: 0.6, ease: "power3.out", scrollTrigger: once(mobile) });
        }
      });

      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <figure ref={root} className={`${studioFont.variable} ${styles.figure}`}>
      <div className={styles.stage} data-stage aria-hidden="true">
        <div className={styles.desktop} data-desktop>
          <ShowcaseDesktop />
        </div>
        <div className={styles.mobile} data-mobile>
          <ShowcaseMobile />
        </div>
        <div className={styles.app} data-app>
          <ShowcaseApp />
        </div>
      </div>
      <figcaption className={`${theme.shell} ${styles.caption}`}>
        <span className="sr-only">
          Website de um estúdio de arquitetura fictício, com versão para computador, versão para telemóvel e uma área de
          cliente para acompanhar a obra.{" "}
        </span>
        <span className={theme.figureNote}>{home.presenceNote}</span>
      </figcaption>
    </figure>
  );
}
