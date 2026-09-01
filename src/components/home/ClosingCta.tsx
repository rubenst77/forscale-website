import { BookingButton } from "@/components/layout/BookingButton";
import styles from "./ClosingCta.module.css";

export function ClosingCta() {
  return (
    <section className={styles.section} aria-labelledby="cta-heading">
      <div className="container">
        <h2 id="cta-heading">What could AI improve in your business?</h2>
        <p>
          Book a free consultation and we will review your current systems,
          workflows and opportunities.
        </p>
        <BookingButton>Book a free consultation</BookingButton>
      </div>
    </section>
  );
}
