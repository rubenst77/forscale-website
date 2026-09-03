import Link from "next/link";
import { BookingButton } from "./BookingButton";
import { company, product } from "@/content/company";
import { footerColumns } from "@/content/navigation";
import styles from "./SiteFooter.module.css";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.top}`}>
        <div className={styles.brandCol}>
          <Link href="/" className={styles.brand}>
            {company.name}
          </Link>
          <p className={styles.tag}>{company.tagline}</p>
          <p className={styles.blurb}>{company.description}</p>
          <p className={styles.where}>Based in Portugal · Working with SMEs in Europe</p>
          <BookingButton size="sm">Book a Meeting</BookingButton>
        </div>

        {footerColumns.map((column) => (
          <nav key={column.title} className={styles.col} aria-label={column.title}>
            <p className={styles.colTitle}>{column.title}</p>
            {column.links.map((item) =>
              item.external ? (
                <a
                  key={`${item.href}-${item.label}`}
                  href={item.href}
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  {item.label}
                </a>
              ) : (
                <Link key={`${item.href}-${item.label}`} href={item.href}>
                  {item.label}
                </Link>
              ),
            )}
          </nav>
        ))}
      </div>

      <div className={`container ${styles.bottom}`}>
        <div className={styles.legal}>
          <p>
            © {year} {company.legalName}
          </p>
          <p>{company.country}</p>
        </div>
        <div className={styles.contacts}>
          <a href={`mailto:${company.email}`} className={styles.email}>
            {company.email}
          </a>
          <a href={company.siteUrl}>{company.siteUrl.replace(/^https?:\/\//, "")}</a>
          <a href={product.url} rel="noopener noreferrer" target="_blank">
            {product.url.replace(/^https?:\/\//, "")}
          </a>
        </div>
      </div>
    </footer>
  );
}
