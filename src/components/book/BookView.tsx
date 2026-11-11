import { BookingButton } from "@/components/layout/BookingButton";
import { CONTACT_EMAIL } from "@/config/booking";
import type { SiteCopy } from "@/content/locales";
import styles from "@/app/(marketing)/book/page.module.css";

export function BookView({ copy }: { copy: SiteCopy }) {
  return (
    <section className={styles.page}>
      <div className="container">
        <h1>{copy.book.h1}</h1>
        <p>{copy.book.intro}</p>
        <div className={styles.actions}>
          <BookingButton>{copy.book.cta}</BookingButton>
        </div>
        <p>{copy.book.calendarNote}</p>
        <p className={styles.emailLine}>
          {copy.book.emailLead}{" "}
          <a href={`mailto:${CONTACT_EMAIL}`} className={styles.email}>
            {CONTACT_EMAIL}
          </a>{" "}
          {copy.book.emailTail}
        </p>
        <h2 className={styles.subheading}>{copy.book.beforeTitle}</h2>
        <p>{copy.book.before}</p>
        <p>{copy.book.proposal}</p>
        <p>{copy.book.fallback}</p>
      </div>
    </section>
  );
}
