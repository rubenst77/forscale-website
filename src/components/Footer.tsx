import Link from "next/link";
import { AskAi } from "@/components/AskAi";
import { Button } from "@/components/Button";
import { FooterCanvas } from "@/components/FooterCanvas";
import { LanguageLinks } from "@/components/LanguageLinks";
import type { Dictionary } from "@/content/locales";
import { CONTACT_EMAIL, XLEAD_URL } from "@/lib/constants";
import { PAGES, type ArticleSlugs, type Locale } from "@/lib/i18n";

const HEADING = "font-caption text-xs uppercase tracking-wider opacity-60";
const LEGAL_LINK = "opacity-60 transition-all duration-300 hover:text-brand hover:opacity-100";

export function Footer({ locale, t, articles }: { locale: Locale; t: Dictionary; articles: ArticleSlugs }) {
  return (
    <footer
      id="footer"
      className="relative z-50 w-full overflow-clip bg-foreground-primary text-brand-light"
      style={{ backgroundColor: "var(--color-night)" }}
    >
      <div className="footer-main relative z-20 container mx-auto px-5 pt-24 lg:px-10">
        <div className="footer-lead">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/symbol.svg" alt="ForScale" width={33} height={32} />
          <p className="max-w-[20ch] text-balance font-serif text-2xl font-light leading-snug lg:text-3xl">{t.site.heading}</p>
          <a href={`mailto:${CONTACT_EMAIL}`} className="mail-link footer-email">
            {CONTACT_EMAIL}
          </a>
          <Button href={PAGES.contact[locale]} variant="light">
            {t.booking.label}
          </Button>
        </div>
        <div className="footer-side">
          <div className="footer-lists">
            <div>
              <p className={HEADING}>{t.footer.company}</p>
              <ul>
                {(["about", "work", "news", "contact"] as const).map((key) => (
                  <li key={key}>
                    <Link href={PAGES[key][locale]}>{t.nav[key]}</Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className={HEADING}>{t.footer.product}</p>
              <ul>
                <li>
                  <a href={XLEAD_URL} target="_blank" rel="noopener noreferrer">
                    XLead {t.nav.byForScale}
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="flex flex-col gap-4">
            <p className={HEADING}>{t.footer.ask}</p>
            <AskAi t={t.footer} />
          </div>
        </div>
      </div>
      <div className="relative z-20 container mx-auto flex flex-wrap items-center gap-x-8 gap-y-2 px-5 pt-16 font-caption text-xs uppercase tracking-wider lg:px-10">
        <span className="opacity-60">© 2026 ForScale Technologies, LDA</span>
        <Link href={PAGES.terms[locale]} className={LEGAL_LINK}>
          {t.footer.terms}
        </Link>
        <Link href={PAGES.privacy[locale]} className={LEGAL_LINK}>
          {t.footer.privacy}
        </Link>
        <LanguageLinks locale={locale} label={t.nav.language} articles={articles} className="footer-languages" />
      </div>
      <div id="footer-wordmark" className="container mx-auto px-5 pt-20 pb-4 lg:px-10">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/brand/footer-wordmark.svg" alt="ForScale AI" width={1512} height={235} loading="lazy" className="relative z-10 w-full mix-blend-screen" />
      </div>
      <div id="footer-tusi" className="pointer-events-none absolute inset-0 z-10">
        <FooterCanvas />
      </div>
    </footer>
  );
}
