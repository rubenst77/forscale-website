import { BookingButton } from "@/components/layout/BookingButton";
import { CONTACT_EMAIL } from "@/config/booking";
import { buildForScalePageMetadata } from "@/lib/seo/page-metadata";
import styles from "./page.module.css";

export const metadata = buildForScalePageMetadata({
  title: "Book a free consultation | ForScale",
  description:
    "Book a free consultation with ForScale. We will review your current systems, workflows and opportunities.",
  path: "/book",
});

export default function BookPage() {
  return (
    <section className={styles.page}>
      <div className="container">
        <h1>Book a free consultation</h1>
        <p>
          We will review your current systems, workflows and opportunities. That
          includes Odoo, the website and the tools around them, and we will be
          specific about where AI is actually useful.
        </p>
        <div className={styles.actions}>
          <BookingButton>Book a free consultation</BookingButton>
        </div>
        <p className={styles.emailLine}>
          Prefer email?{" "}
          <a href={`mailto:${CONTACT_EMAIL}`} className={styles.email}>
            {CONTACT_EMAIL}
          </a>
        </p>
      </div>
    </section>
  );
}
