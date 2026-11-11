"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, type MouseEvent } from "react";
import { useSiteCopy } from "@/components/i18n/LocaleProvider";
import { localizeHref, pathForLocale } from "@/lib/i18n/paths";
import { BrandLockup } from "@/components/brand/BrandLockup";
import { BookingButton } from "./BookingButton";
import type { NavItem } from "@/content/locales/types";
import styles from "./SiteHeader.module.css";

function LanguageSwitch({ pathname }: { pathname: string }) {
  const copy = useSiteCopy();
  const enHref = `/locale?set=en&next=${encodeURIComponent(pathForLocale(pathname, "en"))}`;
  const ptHref = `/locale?set=pt&next=${encodeURIComponent(pathForLocale(pathname, "pt"))}`;

  return (
    <div className={styles.lang} aria-label={copy.ui.langLabel}>
      <a href={ptHref} hrefLang="pt-PT" aria-current={copy.locale === "pt" ? "true" : undefined} className={copy.locale === "pt" ? styles.langOn : undefined}>
        PT
      </a>
      <a href={enHref} hrefLang="en" aria-current={copy.locale === "en" ? "true" : undefined} className={copy.locale === "en" ? styles.langOn : undefined}>
        EN
      </a>
    </div>
  );
}

function NavItem({
  item,
  onClick,
}: {
  item: NavItem;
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
  const pathname = usePathname() || "/";
  const copy = useSiteCopy();
  const homePath = pathForLocale("/", copy.locale);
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
    if (pathname === homePath) {
      event.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const nav = copy.headerNav.map((item) => ({
    ...item,
    href: localizeHref(copy.locale, item.href),
  }));

  return (
    <>
      <header
        className={`${styles.header} ${scrolled ? styles.scrolled : ""} ${open ? styles.menuOpen : ""}`}
      >
        <a href="#main" className="skip-link">
          {copy.ui.skip}
        </a>

        <div className={`container-wide ${styles.bar}`}>
          <Link href={homePath} className={styles.logo} aria-label={copy.ui.logoLabel} onClick={onLogoClick}>
            <BrandLockup />
          </Link>

          <div className={styles.right}>
            <nav className={styles.desktopNav} aria-label={copy.ui.primaryNav}>
              {nav.map((item) => (
                <NavItem key={`${item.href}-${item.label}`} item={item} />
              ))}
            </nav>

            <div className={styles.actions}>
              <LanguageSwitch pathname={pathname} />
              <BookingButton size="sm">{copy.ui.headerCta}</BookingButton>
              <button
                type="button"
                className={styles.menuBtn}
                aria-expanded={open}
                aria-controls="mobile-nav"
                onClick={() => setOpen((value) => !value)}
              >
                <span className="sr-only">{open ? copy.ui.closeMenu : copy.ui.openMenu}</span>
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
        <nav className={`container-wide ${styles.mobileNav}`} aria-label={copy.ui.mobileNav}>
          {nav.map((item) => (
            <NavItem key={`${item.href}-${item.label}`} item={item} onClick={close} />
          ))}
          <BookingButton className={styles.mobileCta}>{copy.ui.headerCta}</BookingButton>
        </nav>
      </div>
    </>
  );
}
