import Link from "next/link";
import { BrandLockup } from "@/components/brand/BrandLockup";
import { company } from "@/content/company";
import { home, mainNav, services } from "@/content/pt/site";
import { CONTACT_EMAIL } from "@/config/booking";
import styles from "./chrome.module.css";
import theme from "./theme.module.css";

export function PtFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={`${theme.shell} ${styles.footerTop}`}>
        <div className={styles.footerIntro}>
          <Link href="/" className={styles.footerBrand} aria-label="ForScale, página inicial">
            <BrandLockup tone="dark" />
          </Link>
          <p>{home.lead}</p>
          <a className={styles.footerMail} href={`mailto:${CONTACT_EMAIL}`}>
            {CONTACT_EMAIL}
          </a>
        </div>
        <nav aria-label="Soluções">
          <p>Soluções</p>
          {services.map((service) => (
            <Link key={service.path} href={service.path}>
              {service.navLabel}
            </Link>
          ))}
        </nav>
        <nav aria-label="Empresa">
          <p>Empresa</p>
          {mainNav.map((item) => (
            <Link key={item.href} href={item.href}>
              {item.label}
            </Link>
          ))}
          <Link href="/book">Agendar reunião</Link>
        </nav>
        <nav aria-label="Informação legal">
          <p>Legal</p>
          <Link href="/politica-de-privacidade">Política de Privacidade</Link>
          <Link href="/politica-de-cookies">Política de Cookies</Link>
        </nav>
      </div>
      <div className={`${theme.shell} ${styles.footerBottom}`}>
        <p>
          © {year} {company.legalName}
        </p>
        <p>{company.country}</p>
      </div>
    </footer>
  );
}
