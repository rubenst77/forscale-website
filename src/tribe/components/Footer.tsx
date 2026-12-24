import Link from "next/link";
import { BOOKING_LABEL, CONTACT_EMAIL, CONTACT_PATH } from "@/tribe/content/booking";
import { SITE } from "@/tribe/content/site";
import { AskAi } from "@/tribe/components/AskAi";
import { FooterCanvas } from "@/tribe/components/FooterCanvas";
import { TribeButton } from "@/tribe/components/TribeButton";

const HEADING = "font-caption text-xs uppercase tracking-wider opacity-50";
const LEGAL_LINK = "opacity-50 transition-all duration-300 hover:text-brand hover:opacity-100";

export function Footer() {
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
          <p className="max-w-[20ch] text-balance font-serif text-2xl font-light leading-snug lg:text-3xl">{SITE.heading}</p>
          <TribeButton href={CONTACT_PATH} variant="light">
            {BOOKING_LABEL}
          </TribeButton>
        </div>
        <div className="footer-side">
          <div className="footer-email">
            <p className={HEADING}>Write to us</p>
            <a href={`mailto:${CONTACT_EMAIL}`} className="mail-link">
              {CONTACT_EMAIL}
            </a>
          </div>
          <div className="footer-lists">
            <div>
              <p className={HEADING}>Company</p>
              <ul>
                <li>
                  <Link href="/about-us">About</Link>
                </li>
                <li>
                  <Link href="/articles">News</Link>
                </li>
                <li>
                  <Link href={CONTACT_PATH}>Contact us</Link>
                </li>
              </ul>
            </div>
            <div>
              <p className={HEADING}>Product</p>
              <ul>
                <li>
                  <a href="https://xlead.app" target="_blank" rel="noopener noreferrer">
                    XLead by ForScale
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="flex flex-col gap-4">
            <p className={HEADING}>Ask an AI about ForScale</p>
            <AskAi />
          </div>
        </div>
      </div>
      <div className="relative z-20 container mx-auto flex flex-wrap items-center gap-x-8 gap-y-2 px-5 pt-20 font-caption text-xs uppercase tracking-wider lg:px-10">
        <span className="opacity-50">© 2026 ForScale Technologies, LDA</span>
        <Link href="/terms-of-service" className={LEGAL_LINK}>
          Terms of Service
        </Link>
        <Link href="/privacy-policy" className={LEGAL_LINK}>
          Privacy Policy
        </Link>
      </div>
      <div id="footer-wordmark" className="container mx-auto px-5 pt-16 pb-4 lg:px-10 lg:pt-48">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/brand/footer-wordmark.svg" alt="ForScale AI" className="relative z-10 w-full mix-blend-screen" />
      </div>
      <div id="footer-tusi" className="pointer-events-none absolute inset-0 z-10">
        <FooterCanvas />
      </div>
    </footer>
  );
}
