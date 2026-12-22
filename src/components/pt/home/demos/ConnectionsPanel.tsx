"use client";

import { useRef } from "react";
import { AppIcon, CheckIcon, DocIcon, FolderIcon, MailIcon } from "../icons";
import { gsap, isPast, MOTION, useGSAP } from "../motion/gsap";
import styles from "./connections.module.css";

const connections = [
  { name: "Email", detail: "Pedidos recebidos", icon: MailIcon },
  { name: "Documentos", detail: "Medidas e condições", icon: DocIcon },
  { name: "Formulário do site", detail: "Novos contactos", icon: AppIcon },
  { name: "Sistema de gestão", detail: "Registo dos pedidos", icon: FolderIcon },
];

export function ConnectionsPanel() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      const mm = gsap.matchMedia();
      mm.add(MOTION, () => {
        const panel = root.current!;
        if (isPast(panel, 0.7)) return;
        const timeline = gsap.timeline({
          defaults: { ease: "power2.inOut" },
          scrollTrigger: { trigger: panel, start: "top 70%", once: true },
        });
        timeline
          .fromTo(q("[data-testing]"), { autoAlpha: 1 }, { autoAlpha: 0, duration: 0.25 }, 0.6)
          .fromTo(q("[data-connected]"), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.3 }, 0.75)
          .fromTo(
            q("[data-last]"),
            { backgroundColor: "rgba(232,103,74,0)" },
            { backgroundColor: "rgba(232,103,74,0.18)", duration: 0.35, yoyo: true, repeat: 1 },
            0.3,
          )
          .fromTo(q("[data-test-row]"), { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.4 }, 0.9);
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <div ref={root} className={styles.panel} aria-hidden="true">
      <div className={styles.head}>
        <strong>Ligações</strong>
        <span>Exemplo ilustrativo</span>
      </div>
      <ul>
        {connections.map((item, index) => {
          const ItemIcon = item.icon;
          const last = index === connections.length - 1;
          return (
            <li key={item.name} data-last={last || undefined}>
              <span className={styles.icon}>
                <ItemIcon />
              </span>
              <span>
                <b>{item.name}</b>
                <small>{item.detail}</small>
              </span>
              <span className={styles.statusSlot}>
                {last ? (
                  <em className={styles.testing} data-testing>
                    Em teste
                  </em>
                ) : null}
                <em className={styles.connected} data-connected={last || undefined}>
                  Ligado
                </em>
              </span>
            </li>
          );
        })}
      </ul>
      <div className={styles.test} data-test-row>
        <CheckIcon />
        <span>
          <b>Teste com a equipa</b>
          <small>Pedido de exemplo registado e confirmado</small>
        </span>
      </div>
    </div>
  );
}
