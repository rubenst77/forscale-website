import { BookingButton } from "@/components/layout/BookingButton";
import { CONTACT_EMAIL, isExternalBookingUrl } from "@/config/booking";
import { buildForScalePageMetadata } from "@/lib/seo/page-metadata";
import styles from "./page.module.css";

export const metadata = buildForScalePageMetadata({
  title: "Book a free consultation | ForScale",
  description:
    "Book a free consultation with ForScale. We will review your current systems, workflows and opportunities.",
  path: "/book",
});

export default function BookPage() {
  const external = isExternalBookingUrl();

  return (
    <section className={styles.page}>
      <div className="container">
        <h1>Book a free consultation</h1>
        <p>
          We will review your current systems, workflows and opportunities — Odoo,
          the website, the tools around them — and be specific about where AI is
          actually useful.
        </p>
        <div className={styles.actions}>
          {external ? (
            <BookingButton>Open scheduler</BookingButton>
          ) : (
            <a href={`mailto:${CONTACT_EMAIL}`} className="btn btn-book">
              Email {CONTACT_EMAIL}
            </a>
          )}
          {external ? (
            <a href={`mailto:${CONTACT_EMAIL}`} className="btn btn-outline">
              Or email {CONTACT_EMAIL}
            </a>
          ) : null}
        </div>
      </div>
    </section>
  );
}
