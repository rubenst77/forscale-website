import { ExamplesBoard } from "@/components/pt/ExamplesBoard";
import { examplesPage } from "@/content/pt/site";
import { buildPtMetadata } from "@/lib/seo/pt";
import styles from "@/components/pt/page.module.css";

export const metadata = buildPtMetadata({
  title: examplesPage.title,
  description: examplesPage.description,
  path: "/exemplos",
});

export default function Page() {
  return (
    <article className={`container-wide ${styles.page}`}>
      <header>
        <h1 className={styles.h1}>{examplesPage.h1}</h1>
        <p className={styles.lead}>{examplesPage.intro}</p>
      </header>
      <ExamplesBoard />
    </article>
  );
}
