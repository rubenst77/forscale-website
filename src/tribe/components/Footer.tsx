import Link from "next/link";
import { SOCIAL_LINKS } from "@/tribe/content/site";
import { VISIBILITY } from "@/tribe/content/visibility";
import { AskAi } from "@/tribe/components/AskAi";
import { FooterCanvas } from "@/tribe/components/FooterCanvas";
import { TribeButton } from "@/tribe/components/TribeButton";

const COMPANY_LINKS = [
  ["/about-us", "About Us"],
  ["/articles", "Insights"],
  ["https://xlead.app", "XLead"],
  ["/contact", "Start a conversation"],
] as const;

export function Footer() {
  return (
    <footer id="footer" className="relative z-50 w-full overflow-clip bg-foreground-primary text-background-tertiary">
      <div className="relative z-20 container mx-auto flex flex-col gap-16 px-5 pt-24 pb-0 text-brand-light lg:flex-row lg:justify-between lg:gap-0 lg:px-10">
        <div className="flex flex-[1_0_0] flex-col gap-10 lg:sticky lg:top-16 lg:self-start">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/symbol.svg" alt="ForScale" width={33} height={32} />
          <p className="max-w-[20ch] text-balance font-serif text-2xl font-light leading-snug lg:text-3xl">
            AI that ships, scales, and compounds.
          </p>
          <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
            <TribeButton href="/contact" variant="light">
              Start a conversation
            </TribeButton>
            <TribeButton href="https://xlead.app" variant="outline-light">
              Visit XLead
            </TribeButton>
          </div>
        </div>
        <div className="flex flex-1 flex-col gap-20">
          <div className="flex flex-col gap-4 lg:gap-6">
            <div className="flex h-10 items-start">
              <p className="font-caption text-xs uppercase tracking-wider opacity-50">Your data</p>
            </div>
            <div className="grid grid-cols-1 gap-8 py-[5px] lg:grid-cols-2 lg:items-center lg:gap-x-8">
              <p className="text-pretty font-sans text-base font-normal leading-relaxed lg:pr-12">
                We agree with you which data we use, who can access it, and which decisions need a person.
              </p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-x-8 gap-y-20">
            <div className="flex min-w-0 flex-col gap-4 lg:gap-6">
              <div className="flex h-10 items-center">
                <p className="font-caption text-xs uppercase tracking-wider opacity-50">Company</p>
              </div>
              <ul className="flex flex-col gap-4 py-[5px] text-base lg:gap-6">
                {COMPANY_LINKS.map(([href, label]) => (
                  <li key={href} className="w-fit">
                    {href.startsWith("http") ? (
                      <a
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="cursor-pointer transition-colors duration-300 hover:text-brand"
                      >
                        {label}
                      </a>
                    ) : (
                      <Link href={href} className="cursor-pointer transition-colors duration-300 hover:text-brand">
                        {label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex min-w-0 flex-col gap-4 lg:gap-6">
              <div className="flex h-10 items-center">
                <p className="font-caption text-xs uppercase tracking-wider opacity-50">Based in</p>
              </div>
              <ul className="flex flex-col gap-4 py-[5px] text-base lg:gap-6">
                <li className="w-fit">
                  <span>Portugal</span>
                </li>
              </ul>
            </div>
          </div>
          <div className="flex min-w-0 flex-col gap-4 lg:gap-6">
            <div className="flex h-10 items-center">
              <p className="font-caption text-xs uppercase tracking-wider opacity-50">Ask an AI about ForScale</p>
            </div>
            <AskAi />
          </div>
        </div>
      </div>
      <div className="relative z-20 container mx-auto flex flex-col gap-4 px-5 pt-20 font-caption text-xs uppercase tracking-wider text-brand-light lg:flex-row lg:items-center lg:gap-0 lg:px-10">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 lg:flex-[1_0_0]">
          <span className="opacity-50">© 2026 ForScale Technologies, LDA</span>
          {VISIBILITY.legalPages ? (
            <>
              <span className="flex items-center gap-x-3">
                <span aria-hidden="true" className="opacity-50">
                  •
                </span>
                <Link href="/terms-of-service" className="opacity-50 transition-all duration-300 hover:text-brand hover:opacity-100">
                  Terms of Service
                </Link>
              </span>
              <span className="flex items-center gap-x-3">
                <span aria-hidden="true" className="opacity-50">
                  •
                </span>
                <Link href="/privacy-policy" className="opacity-50 transition-all duration-300 hover:text-brand hover:opacity-100">
                  Privacy Policy
                </Link>
              </span>
            </>
          ) : null}
        </div>
        <div className="flex flex-wrap items-center justify-start gap-x-3 gap-y-1 lg:flex-1">
          {VISIBILITY.social ? (
            SOCIAL_LINKS.map((link, index) => (
              <span key={link.href} className="flex items-center gap-x-3">
                {index > 0 ? (
                  <span aria-hidden="true" className="opacity-50">
                    •
                  </span>
                ) : null}
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="opacity-50 transition-all duration-300 hover:text-brand hover:opacity-100"
                >
                  {link.label}
                </a>
              </span>
            ))
          ) : (
            <a
              href="mailto:admin@forscale.ai"
              className="opacity-50 transition-all duration-300 hover:text-brand hover:opacity-100"
            >
              admin@forscale.ai
            </a>
          )}
        </div>
      </div>
      <div id="footer-wordmark" className="container mx-auto px-5 pt-16 pb-4 lg:px-10 lg:pt-48">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/brand/footer-wordmark.svg" alt="ForScale AI wordmark logo" className="relative z-10 w-full mix-blend-screen" />
      </div>
      <div id="footer-tusi" className="pointer-events-none absolute inset-0 z-10">
        <FooterCanvas />
      </div>
    </footer>
  );
}
