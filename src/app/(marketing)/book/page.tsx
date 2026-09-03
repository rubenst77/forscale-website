import { BookingButton } from "@/components/layout/BookingButton";
import { JsonLd } from "@/components/seo/JsonLd";
import { CONTACT_EMAIL } from "@/config/booking";
import { buildBreadcrumbJsonLd, buildWebPageJsonLd } from "@/lib/seo/page-json-ld";
import { buildForScalePageMetadata } from "@/lib/seo/page-metadata";
import styles from "./page.module.css";

const TITLE = "Book a free consultation | ForScale";
const DESCRIPTION =
  "Book a free 30-minute consultation with ForScale. We review your Odoo setup, workflows, data and website, then show where AI and automation can help.";

export const metadata = buildForScalePageMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: "/book",
  keywords: ["ForScale consultation", "Odoo AI", "book a meeting", "AI for SMEs"],
});

export default function BookPage() {
  return (
    <section className={styles.page}>
      <JsonLd
        data={buildWebPageJsonLd({
          path: "/book",
          name: TITLE,
          description: DESCRIPTION,
        })}
      />
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "ForScale", path: "/" },
          { name: "Book a consultation", path: "/book" },
        ])}
      />
      <div className="container">
        <h1>Book a free consultation</h1>
        <p>
          We will review your current systems, workflows and opportunities. That
          includes Odoo, the website and the tools around them, and we will be
          specific about where AI is actually useful.
        </p>
        <ul className={styles.topics}>
          <li>Odoo and the software you already run</li>
          <li>Workflows that should be automated</li>
          <li>Data, dashboards and reporting</li>
          <li>Your website and how it feeds sales</li>
        </ul>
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
