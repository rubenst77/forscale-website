"use client";

import { useRef, useState, useSyncExternalStore } from "react";
import { home } from "@/content/pt/site";
import theme from "@/components/pt/theme.module.css";
import { AppIcon, CheckIcon, DocIcon, MailIcon } from "../icons";
import { gsap, isPast, MOTION, ScrollTrigger, useGSAP } from "../motion/gsap";
import { offsetWithin } from "../motion/offsetWithin";
import styles from "./process.module.css";

const sourceIcons = { mail: MailIcon, doc: DocIcon, app: AppIcon };

const fields = [
  { key: "produto", label: "Produto", value: "Estante em carvalho" },
  { key: "medidas", label: "Medidas", value: "2,40 m de largura" },
  { key: "prazo", label: "Prazo", value: "Fevereiro" },
];

const subscribeReduced = (onChange: () => void) => {
  const query = window.matchMedia(MOTION);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
};

/** Draws the connector paths from the real card positions. */
function drawPaths(stage: HTMLElement) {
  const get = (selector: string) => Array.from(stage.querySelectorAll<HTMLElement>(selector));
  const sources = get("[data-source]");
  const message = get("[data-message]")[0];
  const record = get("[data-record]")[0];
  const svg = stage.querySelector("svg[data-wires]");
  if (!message || !record || !svg) return;

  const rect = (element: HTMLElement) => offsetWithin(element, stage);
  const m = rect(message);
  const r = rect(record);
  const horizontal = m.x >= rect(sources[0]).x + rect(sources[0]).w - 1;
  const curve = (x1: number, y1: number, x2: number, y2: number) => {
    const bend = horizontal ? [(x1 + x2) / 2, y1, (x1 + x2) / 2, y2] : [x1, (y1 + y2) / 2, x2, (y1 + y2) / 2];
    return `M${x1} ${y1} C${bend[0]} ${bend[1]} ${bend[2]} ${bend[3]} ${x2} ${y2}`;
  };

  svg.setAttribute("viewBox", `0 0 ${stage.clientWidth} ${stage.clientHeight}`);
  const paths = sources.map((source) => {
    const s = rect(source);
    return horizontal
      ? curve(s.x + s.w, s.y + s.h / 2, m.x, m.y + m.h / 2)
      : curve(s.x + s.w / 2, s.y + s.h, m.x + m.w / 2, m.y);
  });
  paths.push(
    horizontal
      ? curve(m.x + m.w, m.y + m.h / 2, r.x, r.y + r.h / 2)
      : curve(m.x + m.w / 2, m.y + m.h, r.x + r.w / 2, r.y),
  );
  svg.querySelectorAll("path").forEach((path, index) => path.setAttribute("d", paths[index] ?? ""));
}

export function ProcessStage() {
  const root = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<ReturnType<typeof gsap.timeline> | null>(null);
  const [ready, setReady] = useState(false);
  const motion = useSyncExternalStore(
    subscribeReduced,
    () => window.matchMedia(MOTION).matches,
    () => false,
  );

  useGSAP(
    () => {
      const stage = root.current?.querySelector<HTMLElement>("[data-stage]");
      if (!stage) return;
      const q = gsap.utils.selector(stage);
      drawPaths(stage);

      let width = stage.clientWidth;
      let pending: number | undefined;
      const observer = new ResizeObserver(() => {
        window.clearTimeout(pending);
        pending = window.setTimeout(() => {
          drawPaths(stage);
          if (stage.clientWidth === width) return;
          width = stage.clientWidth;
          const timeline = timelineRef.current;
          if (!timeline) return;
          if (timeline.progress() > 0 && timeline.progress() < 1) timeline.progress(1);
          else if (timeline.progress() === 0) timeline.invalidate();
        }, 120);
      });
      observer.observe(stage);

      const mm = gsap.matchMedia();
      mm.add({ motion: MOTION, small: "(max-width: 899.98px)" }, (context) => {
        const { motion: allowed, small } = context.conditions as Record<string, boolean>;
        if (!allowed) return;

        const sources = q<HTMLElement>("[data-source]");
        const wires = q<SVGPathElement>("svg[data-wires] path");
        const timeline = gsap.timeline({ paused: true, defaults: { ease: "power2.inOut" } });
        timelineRef.current = timeline;

        timeline
          .fromTo(sources[0], { y: 0 }, { y: -4, duration: 0.35 }, 0)
          .fromTo(sources[0].querySelector("[data-ring]"), { opacity: 0 }, { opacity: 1, duration: 0.35 }, 0)
          .fromTo(sources.slice(1), { opacity: 1 }, { opacity: 0.55, duration: 0.35 }, 0)
          .fromTo(wires[0], { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.65 }, 0.35)
          .fromTo(wires.slice(1, 3), { opacity: 0 }, { opacity: 1, duration: 0.6 }, 0.5)
          .fromTo(wires[3], { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.65 }, 2.05)
          .fromTo(
            q("[data-mark]"),
            { backgroundSize: "0% 100%" },
            { backgroundSize: "100% 100%", duration: 0.35, stagger: 0.25, ease: "power3.out" },
            1.1,
          );

        fields.forEach((field, index) => {
          const value = q<HTMLElement>(`[data-value="${field.key}"]`)[0];
          const at = 2.1 + index * 0.2;
          if (small) {
            timeline.fromTo(value, { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.45 }, at + 0.2);
            return;
          }
          const mark = q<HTMLElement>(`[data-mark="${field.key}"]`)[0];
          const chip = q<HTMLElement>(`[data-chip="${field.key}"]`)[0];
          timeline
            .fromTo(value, { opacity: 0 }, { opacity: 1, duration: 0.15 }, at + 0.55)
            .fromTo(
              chip,
              { x: () => offsetWithin(mark, stage).x, y: () => offsetWithin(mark, stage).y },
              { x: () => offsetWithin(value, stage).x, y: () => offsetWithin(value, stage).y, duration: 0.65, immediateRender: false },
              at,
            )
            .fromTo(chip, { opacity: 0 }, { opacity: 1, duration: 0.1, immediateRender: false }, at)
            .to(chip, { opacity: 0, duration: 0.15 }, at + 0.6);
        });

        timeline
          .fromTo(q('[data-status="draft"]'), { autoAlpha: 1 }, { autoAlpha: 0, duration: 0.25 }, 3.25)
          .fromTo(q('[data-status="ready"]'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.3 }, 3.45)
          .fromTo(sources.slice(1), { opacity: 0.55 }, { opacity: 1, duration: 0.3, immediateRender: false }, 3.5);

        if (isPast(stage, 0.65)) {
          timeline.progress(1);
        } else {
          ScrollTrigger.create({
            trigger: stage,
            start: "top 65%",
            once: true,
            onEnter: () => timeline.play(),
          });
        }
        setReady(true);

        return () => {
          timelineRef.current = null;
        };
      });

      return () => {
        window.clearTimeout(pending);
        observer.disconnect();
        mm.revert();
      };
    },
    { scope: root },
  );

  return (
    <div ref={root}>
      <figure className={styles.figure}>
        <div className={styles.stage} data-stage aria-hidden="true">
          <svg className={styles.wires} data-wires preserveAspectRatio="none">
            <path pathLength={1} />
            <path pathLength={1} />
            <path pathLength={1} />
            <path pathLength={1} />
          </svg>

          <div className={styles.sources}>
            {home.automation.sources.map((source) => {
              const SourceIcon = sourceIcons[source.icon];
              return (
                <div key={source.kind} className={styles.source} data-source>
                  <span className={styles.ring} data-ring />
                  <span className={styles.sourceIcon}>
                    <SourceIcon />
                  </span>
                  <span>
                    <small>{source.kind}</small>
                    <strong>{source.title}</strong>
                  </span>
                </div>
              );
            })}
          </div>

          <div className={styles.message} data-message>
            <div className={styles.messageHead}>
              <span className={styles.avatar}>C</span>
              <span>
                <strong>Cliente</strong>
                <small>Pedido de orçamento</small>
              </span>
            </div>
            <p>
              Bom dia, precisamos de uma <mark data-mark="produto">estante em carvalho</mark> para o escritório, com{" "}
              <mark data-mark="medidas">2,40 m de largura</mark>. Gostaríamos de a receber em{" "}
              <mark data-mark="prazo">fevereiro</mark>.
            </p>
            <p>Obrigado.</p>
            <span className={styles.attachment}>
              <DocIcon />
              Medidas da estante
            </span>
          </div>

          <div className={styles.record} data-record>
            <div className={styles.recordBar}>
              <span>Sistema de gestão</span>
              <span>Pedidos</span>
            </div>
            <div className={styles.recordBody}>
              <div className={styles.recordTitle}>
                <strong>Novo pedido de orçamento</strong>
                <span className={styles.statusSlot}>
                  <span className={styles.draft} data-status="draft">
                    Em preparação
                  </span>
                  <span className={styles.readyStatus} data-status="ready">
                    <CheckIcon />
                    Pronto para revisão
                  </span>
                </span>
              </div>
              <dl>
                {fields.map((field) => (
                  <div key={field.key}>
                    <dt>{field.label}</dt>
                    <dd>
                      <span data-value={field.key}>{field.value}</span>
                    </dd>
                  </div>
                ))}
                <div>
                  <dt>Responsável</dt>
                  <dd>
                    <span>Equipa comercial</span>
                  </dd>
                </div>
              </dl>
              <div className={styles.recordActions}>
                <span className={styles.confirm}>Rever e confirmar</span>
                <span className={styles.edit}>Editar</span>
              </div>
            </div>
          </div>

          {fields.map((field) => (
            <span key={field.key} className={styles.chip} data-chip={field.key}>
              {field.value}
            </span>
          ))}
        </div>
        <figcaption className={styles.caption}>
          <span className="sr-only">
            Um email com um pedido de orçamento, as medidas e o formulário do site são reunidos num registo do sistema de
            gestão, com produto, medidas, prazo e responsável, pronto para revisão.{" "}
          </span>
          <span className={theme.figureNote}>{home.automation.note}</span>
          {ready && motion ? (
            <button type="button" className={styles.replay} onClick={() => timelineRef.current?.invalidate().restart()}>
              <span aria-hidden="true">↻</span>
              {home.automation.replay}
            </button>
          ) : null}
        </figcaption>
      </figure>
    </div>
  );
}
