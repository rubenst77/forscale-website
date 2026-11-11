"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, type MouseEvent } from "react";
import { BookingButton } from "./BookingButton";
import { headerNav, type NavLink } from "@/content/navigation";
import styles from "./SiteHeader.module.css";

function NavItem({
  item,
  onClick,
}: {
  item: NavLink;
  onClick?: () => void;
}) {
  if (item.external) {
    return (
      <a
        href={item.href}
        rel="noopener noreferrer"
        target="_blank"
        onClick={onClick}
      >
        {item.label}
      </a>
    );
  }

  return (
    <Link href={item.href} onClick={onClick}>
      {item.label}
    </Link>
  );
}

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1081px)");
    const onChange = () => {
      if (mq.matches) setOpen(false);
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const close = () => setOpen(false);

  const onLogoClick = (event: MouseEvent<HTMLAnchorElement>) => {
    close();
    if (pathname === "/") {
      event.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <>
      <header
        className={`${styles.header} ${scrolled ? styles.scrolled : ""} ${open ? styles.menuOpen : ""}`}
      >
        <a href="#main" className="skip-link">
          Saltar para o conteúdo
        </a>

        <div className={`container-wide ${styles.bar}`}>
          <Link href="/" className={styles.logo} aria-label="Página inicial ForScale" onClick={onLogoClick}>
            ForScale
          </Link>

          <div className={styles.right}>
            <nav className={styles.desktopNav} aria-label="Principal">
              {headerNav.map((item) => (
                <NavItem key={`${item.href}-${item.label}`} item={item} />
              ))}
            </nav>

            <div className={styles.actions}>
              <BookingButton size="sm" href="/book">Falar connosco</BookingButton>
              <button
                type="button"
                className={styles.menuBtn}
                aria-expanded={open}
                aria-controls="mobile-nav"
                onClick={() => setOpen((value) => !value)}
              >
                <span className="sr-only">{open ? "Fechar menu" : "Abrir menu"}</span>
                <span className={`${styles.menuIcon} ${open ? styles.menuIconOpen : ""}`} aria-hidden />
              </button>
            </div>
          </div>
        </div>
      </header>

      <div
        id="mobile-nav"
        className={`${styles.mobile} ${open ? styles.mobileOpen : ""}`}
        aria-hidden={!open}
      >
        <nav className={`container-wide ${styles.mobileNav}`} aria-label="Telemóvel">
          {headerNav.map((item) => (
            <NavItem key={`${item.href}-${item.label}`} item={item} onClick={close} />
          ))}
          <BookingButton className={styles.mobileCta} href="/book">Falar connosco</BookingButton>
        </nav>
      </div>
    </>
  );
}
