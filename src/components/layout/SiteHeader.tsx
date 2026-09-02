"use client";

import Link from "next/link";
import { useEffect, useId, useState } from "react";
import { BookingButton } from "./BookingButton";
import { company } from "@/content/company";
import { primaryNav, solutionLinks } from "@/content/navigation";
import styles from "./SiteHeader.module.css";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [solutionsOpen, setSolutionsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const solutionsId = useId();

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

  const closeAll = () => {
    setOpen(false);
    setSolutionsOpen(false);
  };

  return (
    <>
      <header className={`${styles.header} ${scrolled ? styles.scrolled : ""}`}>
        <a href="#main" className="skip-link">
          Skip to content
        </a>

        <div className={styles.utility}>
          <div className={`container ${styles.utilityInner}`}>
            <p>
              {company.legalName}
              <span aria-hidden="true"> · </span>
              {company.country}
            </p>
            <a href={`mailto:${company.email}`}>{company.email}</a>
          </div>
        </div>

        <div className={`container ${styles.bar}`}>
          <Link href="/" className={styles.logo} aria-label="ForScale home" onClick={closeAll}>
            ForScale
          </Link>

          <nav className={styles.desktopNav} aria-label="Primary">
            <div
              className={styles.dropdown}
              onMouseEnter={() => setSolutionsOpen(true)}
              onMouseLeave={() => setSolutionsOpen(false)}
            >
              <button
                type="button"
                className={styles.dropBtn}
                aria-expanded={solutionsOpen}
                aria-controls={solutionsId}
                onClick={() => setSolutionsOpen((value) => !value)}
              >
                Solutions
              </button>
              <div id={solutionsId} className={`${styles.panel} ${solutionsOpen ? styles.panelOpen : ""}`}>
                {solutionLinks.map((item) => (
                  <Link key={item.href} href={item.href} onClick={closeAll}>
                    <span>{item.label}</span>
                    {item.description ? <small>{item.description}</small> : null}
                  </Link>
                ))}
              </div>
            </div>
            {primaryNav.map((item) => (
              <Link key={`${item.href}-${item.label}`} href={item.href}>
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
          <p className={styles.mobileLabel}>Solutions</p>
          {solutionLinks.map((item) => (
            <Link key={item.href} href={item.href} onClick={closeAll}>
              {item.label}
            </Link>
          ))}
          {primaryNav.map((item) => (
            <Link key={`${item.href}-${item.label}`} href={item.href} onClick={closeAll}>
              {item.label}
            </Link>
          ))}
          <a href={`mailto:${company.email}`} onClick={closeAll}>
            {company.email}
          </a>
          <BookingButton className={styles.mobileCta}>Book a Meeting</BookingButton>
        </nav>
      </div>
    </>
  );
}
