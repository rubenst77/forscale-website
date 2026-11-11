"use client";

import Link from "next/link";
import { useSiteCopy } from "@/components/i18n/LocaleProvider";
import { localizeHref, pathForLocale } from "@/lib/i18n/paths";
import { BrandLockup } from "@/components/brand/BrandLockup";
import { company, product } from "@/content/company";
import styles from "./SiteFooter.module.css";

export function SiteFooter() {
  const year = new Date().getFullYear();
  const copy = useSiteCopy();

  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.top}`}>
        <div className={styles.brandCol}>
          <Link href={pathForLocale("/", copy.locale)} className={styles.brand}>
            <BrandLockup tone="dark" />
          </Link>
          <p className={styles.tag}>{copy.company.tagline}</p>
          <p className={styles.blurb}>{copy.company.description}</p>
          <Link href={pathForLocale("/book", copy.locale)} className="btn btn-book btn-sm">
            {copy.ui.footerCta}
          </Link>
        </div>

        {copy.footerColumns.map((column) => (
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
                <Link key={`${item.href}-${item.label}`} href={localizeHref(copy.locale, item.href)}>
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
