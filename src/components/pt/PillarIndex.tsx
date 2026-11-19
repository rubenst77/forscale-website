"use client";

import Link from "next/link";
import { useState } from "react";
import { previews, services, type ServiceId } from "@/content/pt/site";
import styles from "./home.module.css";

export function PillarIndex() {
  const [active, setActive] = useState<ServiceId>("comercial");

  return (
    <div className={styles.pillarGrid}>
      <div>
        {services.map((service) => (
          <Link
            key={service.id}
            href={service.path}
            className={styles.row}
            data-active={active === service.id}
            onMouseEnter={() => setActive(service.id)}
            onFocus={() => setActive(service.id)}
          >
            <span className={styles.number}>{service.index}</span>
            <span>
              <span className={styles.title}>{service.homeTitle}</span>
              <span className={styles.text}>{service.homeText}</span>
              <span className={styles.cue}>{service.homeLink}</span>
            </span>
            <span className={styles.arrow} aria-hidden="true">
              →
            </span>
          </Link>
        ))}
      </div>
      <div className={styles.preview} aria-hidden="true">
        {services.map((service) => {
          const preview = previews[service.id];
          return (
            <div key={service.id} className={`${styles.card} ${active === service.id ? styles.cardOn : ""}`}>
              <div>
                <p className={styles.kicker}>{preview.kicker}</p>
                <p className={styles.title}>{preview.title}</p>
              </div>
              <ul>
                {preview.lines.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </div>
  );
}
