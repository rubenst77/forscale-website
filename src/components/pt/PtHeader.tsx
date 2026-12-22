"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState, type MouseEvent } from "react";
import { BrandLockup } from "@/components/brand/BrandLockup";
import { home, mainNav, services } from "@/content/pt/site";
import { pathForLocale } from "@/lib/i18n/paths";
import { MeetLink } from "./MeetLink";
import styles from "./chrome.module.css";
import theme from "./theme.module.css";

function isCurrent(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

function benefitFor(id: string) {
  return home.pillars.find((pillar) => pillar.service === id)?.benefit;
}

export function PtHeader() {
  const pathname = usePathname() || "/";
  const menuId = useId();
  const solutionsId = useId();
  const solutionsRef = useRef<HTMLDivElement>(null);
  const solutionsButtonRef = useRef<HTMLButtonElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  const [mobile, setMobile] = useState(false);
  const [seenPath, setSeenPath] = useState(pathname);
  if (seenPath !== pathname) {
    setSeenPath(pathname);
    setOpen(false);
    setMobile(false);
  }
  const enHref = `/locale?set=en&next=${encodeURIComponent(pathForLocale(pathname, "en"))}`;
  const ptHref = `/locale?set=pt&next=${encodeURIComponent(pathForLocale(pathname, "pt"))}`;

  useEffect(() => {
    if (!mobile) return;
    document.body.style.overflow = "hidden";
    const wide = window.matchMedia("(min-width: 1040px)");
    const onWide = () => wide.matches && setMobile(false);
    wide.addEventListener("change", onWide);
    return () => {
      document.body.style.overflow = "";
      wide.removeEventListener("change", onWide);
    };
  }, [mobile]);

  useEffect(() => {
    if (!open && !mobile) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      if (mobile) menuButtonRef.current?.focus();
      else solutionsButtonRef.current?.focus();
      setOpen(false);
      setMobile(false);
    };
    const onPointer = (event: PointerEvent) => {
      if (!solutionsRef.current?.contains(event.target as Node)) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onPointer);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onPointer);
    };
  }, [open, mobile]);

  const onLogoClick = (event: MouseEvent<HTMLAnchorElement>) => {
    setMobile(false);
    if (pathname === "/") {
      event.preventDefault();
      window.scrollTo({ top: 0 });
    }
  };

  const closeAll = () => {
    setOpen(false);
    setMobile(false);
  };

  return (
    <>
      <header className={styles.header}>
        <a href="#main" className="skip-link">
          Saltar para o conteúdo
        </a>
        <div className={`${pathname === "/" ? theme.shell : "container-wide"} ${styles.bar}`}>
          <Link href="/" className={styles.logo} aria-label="ForScale, página inicial" onClick={onLogoClick}>
            <BrandLockup />
          </Link>

          <nav className={styles.desktop} aria-label="Principal">
            <div
              ref={solutionsRef}
              className={styles.solutions}
              onBlur={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setOpen(false);
              }}
            >
              <button
                ref={solutionsButtonRef}
                type="button"
                className={`${styles.navLink} ${styles.solutionBtn}`}
                data-current={pathname.startsWith("/solucoes") || undefined}
                aria-expanded={open}
                aria-controls={solutionsId}
                onClick={() => setOpen((value) => !value)}
              >
                Soluções
                <span className={styles.chevron} aria-hidden="true" />
              </button>
              <div id={solutionsId} className={styles.panel} data-open={open || undefined}>
                {services.map((service) => (
                  <Link
                    key={service.path}
                    href={service.path}
                    className={styles.panelItem}
                    aria-current={isCurrent(pathname, service.path) ? "page" : undefined}
                    onClick={closeAll}
                  >
                    <strong>{service.navLabel}</strong>
                    <span>{benefitFor(service.id)}</span>
                  </Link>
                ))}
                <Link href="/#pilares" className={styles.panelAll} onClick={closeAll}>
                  Ver na página inicial <span aria-hidden="true">→</span>
                </Link>
              </div>
            </div>
            {mainNav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={styles.navLink}
                aria-current={isCurrent(pathname, item.href) ? "page" : undefined}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className={styles.actions}>
            <div className={styles.lang} aria-label="Idioma">
              <a href={ptHref} hrefLang="pt-PT" aria-current="true">
                PT
              </a>
              <a href={enHref} hrefLang="en">
                EN
              </a>
            </div>
            <MeetLink className={`${styles.headerCta} ${styles.ctaLong}`} />
            <MeetLink className={`${styles.headerCta} ${styles.ctaShort}`} label="Agendar reunião">
              Agendar
            </MeetLink>
            <button
              ref={menuButtonRef}
              type="button"
              className={styles.menuBtn}
              aria-expanded={mobile}
              aria-controls={menuId}
              onClick={() => setMobile((value) => !value)}
            >
              <span className="sr-only">{mobile ? "Fechar menu" : "Abrir menu"}</span>
              <span className={`${styles.menuIcon} ${mobile ? styles.menuIconOpen : ""}`} aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <div id={menuId} className={styles.mobile} hidden={!mobile}>
        <nav className={`${theme.shell} ${styles.mobileNav}`} aria-label="Telemóvel">
          <p className={styles.mobileLabel}>Soluções</p>
          {services.map((service) => (
            <Link key={service.path} href={service.path} onClick={closeAll}>
              {service.navLabel}
            </Link>
          ))}
          <Link href="/#pilares" onClick={closeAll}>
            Ver na página inicial
          </Link>
          <p className={styles.mobileLabel}>Empresa</p>
          {mainNav.map((item) => (
            <Link key={item.href} href={item.href} onClick={closeAll}>
              {item.label}
            </Link>
          ))}
          <div className={styles.mobileLang} aria-label="Idioma">
            <a href={ptHref} hrefLang="pt-PT" aria-current="true">
              Português
            </a>
            <a href={enHref} hrefLang="en">
              English
            </a>
          </div>
        </nav>
      </div>
    </>
  );
}
