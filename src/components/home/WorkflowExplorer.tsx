"use client";

import { useState } from "react";
import { workflowCases } from "@/content/site";
import styles from "./WorkflowExplorer.module.css";

export function WorkflowExplorer() {
  const [activeId, setActiveId] = useState<(typeof workflowCases)[number]["id"]>(
    workflowCases[0].id,
  );
  const active = workflowCases.find((item) => item.id === activeId) ?? workflowCases[0];

  return (
    <section className={styles.section} aria-labelledby="workflow-heading">
      <div className={`container-wide ${styles.inner}`}>
        <div className={styles.copy}>
          <h2 id="workflow-heading">See how AI fits into your business.</h2>
          <p>
            Select a workflow. The path stays the same idea: a request comes in, AI
            understands it, Odoo holds the record, the right next step happens.
          </p>
          <div className={styles.cases} aria-label="Business workflows">
            {workflowCases.map((item) => (
              <button
                key={item.id}
                type="button"
                aria-pressed={item.id === activeId}
                className={item.id === activeId ? styles.tabActive : styles.tab}
                onClick={() => setActiveId(item.id)}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <ol className={styles.steps} aria-live="polite">
          {active.steps.map((step, index) => (
            <li key={`${active.id}-${step}`}>
              {index > 0 ? <span className={styles.stepLine} aria-hidden /> : null}
              <span className={step === "AI" ? styles.stepAi : styles.stepNode}>{step}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
