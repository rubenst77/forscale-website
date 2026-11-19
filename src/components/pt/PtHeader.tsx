"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState, type MouseEvent } from "react";
import { BrandLockup } from "@/components/brand/BrandLockup";
import { mainNav, services } from "@/content/pt/site";
import { pathForLocale } from "@/lib/i18n/paths";
import { MeetLink } from "./MeetLink";
import styles from "./chrome.module.css";

function readHeaderTone(): "light" | "plum" | "ink" {
  const top = 72;
  const staticStage =
    window.matchMedia("(max-width: 980px)").matches || window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let tone: "light" | "plum" | "ink" = "light";
  document.querySelectorAll<HTMLElement>("[data-header]").forEach((node) => {
    if (!staticStage && node.dataset.headerActive === "false") return;
    const rect = node.getBoundingClientRect();
    const value = node.dataset.header;
    if (rect.top < top && rect.bottom > top - 4 && (value === "plum" || value === "ink")) tone = value;
  });
  return tone;
}

function isCurrent(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function PtHeader() {
  const pathname = usePathname() || "/";
  const menuId = useId();
  const solutionsId = useId();
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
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
    document.body.style.overflow = mobile ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobile]);

  useEffect(() => {
    if (!open && !mobile) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        setMobile(false);
        buttonRef.current?.focus();
      }
    };
    const onPointer = (event: globalThis.MouseEvent) => {
      const target = event.target as Node;
      if (panelRef.current?.contains(target) || buttonRef.current?.contains(target)) return;
      setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("mousedown", onPointer);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("mousedown", onPointer);
    };
  }, [open, mobile]);

  const onLogoClick = (event: MouseEvent<HTMLAnchorElement>) => {
    setMobile(false);
    if (pathname === "/") {
      event.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const solutionsCurrent = pathname.startsWith("/solucoes");
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = headerRef.current;
    if (!el) return;
    let frame = 0;
    const apply = () => {
      const tone = readHeaderTone();
      el.classList.toggle(styles.onPlum, tone === "plum");
      el.classList.toggle(styles.onInk, tone === "ink");
    };
    const schedule = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(apply);
    };
    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    window.addEventListener("fs-surface", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      window.removeEventListener("fs-surface", schedule);
      el.classList.remove(styles.onPlum, styles.onInk);
    };
  }, [pathname]);

  return (
    <>
      <header ref={headerRef} className={styles.header}>
        <a href="#main" className="skip-link">
          Saltar para o conteúdo
        </a>
        <div className={`container-wide ${styles.bar} ${pathname === "/" ? styles.homeBar : ""}`}>
          <Link href="/" className={styles.logo} aria-label="ForScale, página inicial" onClick={onLogoClick}>
            <BrandLockup />
          </Link>

          <nav className={styles.desktop} aria-label="Principal">
            <div className={styles.solutions}>
              <button
                ref={buttonRef}
                type="button"
                className={`${styles.solutionBtn} ${solutionsCurrent ? styles.current : ""}`}
                aria-expanded={open}
                aria-controls={solutionsId}
                onClick={() => setOpen((value) => !value)}
              >
                Soluções
              </button>
              <div ref={panelRef} id={solutionsId} className={styles.panel} hidden={!open}>
                {services.map((service) => (
                  <Link key={service.path} href={service.path} aria-current={isCurrent(pathname, service.path) ? "page" : undefined}>
                    <span>{service.index}</span>
                    {service.navLabel}
                  </Link>
                ))}
                <Link href="/#pilares">Ver na página inicial</Link>
              </div>
            </div>
            {mainNav.map((item) => (
              <Link key={item.href} href={item.href} aria-current={isCurrent(pathname, item.href) ? "page" : undefined}>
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
            <MeetLink className={styles.headerCta} />
            <button
              type="button"
              className={styles.menuBtn}
              aria-expanded={mobile}
              aria-controls={menuId}
              onClick={() => setMobile((value) => !value)}
            >
              <span className="sr-only">{mobile ? "Fechar menu" : "Abrir menu"}</span>
              <span className={`${styles.menuIcon} ${mobile ? styles.menuIconOpen : ""}`} aria-hidden />
            </button>
          </div>
        </div>
      </header>

      <div id={menuId} className={styles.mobile} hidden={!mobile}>
        <nav className={`container-wide ${styles.mobileNav}`} aria-label="Telemóvel">
          <p className={styles.mobileLabel}>Soluções</p>
          {services.map((service) => (
            <Link key={service.path} href={service.path} onClick={() => setMobile(false)}>
              {service.navLabel}
            </Link>
          ))}
          <Link href="/#pilares" onClick={() => setMobile(false)}>
            Ver na página inicial
          </Link>
          {mainNav.map((item) => (
            <Link key={item.href} href={item.href} onClick={() => setMobile(false)}>
              {item.label}
            </Link>
          ))}
          <div className={styles.mobileLang} aria-label="Idioma">
            <a href={ptHref} hrefLang="pt-PT" aria-current="true">
              PT
            </a>
            <a href={enHref} hrefLang="en">
              EN
            </a>
          </div>
        </nav>
      </div>
    </>
  );
}
