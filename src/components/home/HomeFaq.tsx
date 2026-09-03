import Link from "next/link";
import { SectionShell } from "@/components/motion/SectionShell";
import { JsonLd } from "@/components/seo/JsonLd";
import { faq } from "@/content/home";
import { buildFaqJsonLd } from "@/lib/seo/page-json-ld";
import styles from "./HomeFaq.module.css";

export function HomeFaq() {
  const schemaItems = faq.items.map((item) => ({
    question: item.question,
    answer: item.linkLabel ? `${item.answer} ${item.linkLabel}.` : item.answer,
  }));

  return (
    <>
      <JsonLd data={buildFaqJsonLd(schemaItems)} />
      <SectionShell
        id="faq"
        eyebrow={faq.eyebrow}
        titleLines={[...faq.titleLines]}
        headingId="faq-heading"
        tone="light"
      >
        <div className={styles.list}>
          {faq.items.map((item) => (
            <details key={item.question} className={styles.item}>
              <summary className={styles.question}>{item.question}</summary>
              <p className={styles.answer}>
                {item.answer}
                {item.href && item.linkLabel ? (
                  <>
                    {" "}
                    <Link href={item.href} className={styles.link}>
                      {item.linkLabel}
                    </Link>
                  </>
                ) : null}
              </p>
            </details>
          ))}
        </div>
      </SectionShell>
    </>
  );
}
