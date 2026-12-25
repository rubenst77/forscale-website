import { BookPanel } from "@/components/pt/BookPanel";
import { bookPage } from "@/content/pt/site";
import { subjectFromQuery } from "@/lib/contact/validate";
import { buildPtMetadata } from "@/lib/seo/pt";
import styles from "@/components/pt/page.module.css";

export const metadata = buildPtMetadata({
  title: bookPage.title,
  description: bookPage.description,
  path: "/book",
});

export default async function BookPage({
  searchParams,
}: {
  searchParams: Promise<{ assunto?: string }>;
}) {
  const { assunto } = await searchParams;
  const subject = subjectFromQuery(assunto);

  return (
    <article className={`container-wide ${styles.page}`}>
      <header>
        <h1 className={styles.h1}>{bookPage.h1}</h1>
        <p className={styles.lead}>{bookPage.intro}</p>
      </header>
      <BookPanel key={subject || "none"} subject={subject} />
    </article>
  );
}
