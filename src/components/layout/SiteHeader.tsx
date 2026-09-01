"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { BookingButton } from "./BookingButton";
import styles from "./SiteHeader.module.css";

const nav = [
  { href: "/#solutions", label: "Solutions" },
  { href: "/#odoo", label: "Odoo + AI" },
  { href: "/#xlead", label: "XLead" },
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header className={`${styles.header} ${scrolled ? styles.scrolled : ""}`}>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <div className={`container ${styles.bar}`}>
          <Link href="/" className={styles.logo} aria-label="ForScale home">
            ForScale
          </Link>

          <nav className={styles.desktopNav} aria-label="Primary">
            {nav.map((item) => (
              <Link key={item.href} href={item.href}>
                {item.label}
              </Link>
            ))}
          </nav>

          <div className={styles.actions}>
            <BookingButton size="sm">Book a Meeting</BookingButton>
            <button
              type="button"
              className={styles.menuBtn}
              aria-expanded={open}
              aria-controls="mobile-nav"
              onClick={() => setOpen((value) => !value)}
            >
              <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
              <span className={`${styles.menuIcon} ${open ? styles.menuIconOpen : ""}`} aria-hidden />
            </button>
          </div>
        </div>
      </header>

      <div
        id="mobile-nav"
        className={`${styles.mobile} ${open ? styles.mobileOpen : ""}`}
        aria-hidden={!open}
      >
        <nav className={`container ${styles.mobileNav}`} aria-label="Mobile">
          {nav.map((item) => (
            <Link key={item.href} href={item.href} onClick={() => setOpen(false)}>
              {item.label}
            </Link>
          ))}
          <BookingButton className={styles.mobileCta}>Book a Meeting</BookingButton>
        </nav>
      </div>
    </>
  );
}
