import Link from "next/link";
import { ASK_AI, ASK_QUESTIONS, SOCIAL_LINKS } from "@/tribe/content/site";
import { TribeButton } from "@/tribe/components/TribeButton";

export function Footer() {
  return (
    <footer id="footer" className="relative z-50 w-full overflow-clip bg-foreground-primary text-background-tertiary">
      <div className="relative z-20 container mx-auto flex flex-col gap-16 px-5 pt-24 pb-0 text-brand-light lg:flex-row lg:justify-between lg:gap-0 lg:px-10">
        <div className="flex flex-[1_0_0] flex-col gap-10 lg:sticky lg:top-16 lg:self-start">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/symbol-inverted.svg" alt="Tribe AI symbol" width={27} height={32} />
          <p className="max-w-[20ch] text-balance font-serif text-2xl font-light leading-snug lg:text-3xl">
            AI that ships, scales, and compounds.
          </p>
          <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
            <TribeButton href="/contact" variant="light">
              Start a conversation
            </TribeButton>
            <TribeButton href="/careers" variant="outline-light">
              Join us
            </TribeButton>
          </div>
        </div>
        <div className="flex flex-1 flex-col gap-20">
          <div className="flex flex-col gap-4 lg:gap-6">
            <p className="font-caption text-xs uppercase tracking-wider opacity-50">Security & Compliance</p>
            <div className="grid grid-cols-1 gap-8 py-[5px] lg:grid-cols-2 lg:items-center lg:gap-x-8">
              <p className="text-pretty font-sans text-base font-normal leading-relaxed lg:pr-12">
                SOC 2 Type II certified, Microsoft SSPA compliant. Your data — and the AI we build on it — stays inside your walls.
              </p>
              <div className="flex items-center gap-6 opacity-50">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/media/cert-aicpa.svg" alt="AICPA SOC" width={100} height={100} />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/media/cert-sspa.svg" alt="SSPA" width={100} height={100} />
              </div>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-x-8 gap-y-20">
            <div className="flex min-w-0 flex-col gap-4 lg:gap-6">
              <p className="font-caption text-xs uppercase tracking-wider opacity-50">Company</p>
              <ul className="flex flex-col gap-4 py-[5px] text-base lg:gap-6">
                {[
                  ["/about-us", "About Us"],
                  ["/careers", "Careers"],
                  ["/articles", "Insights"],
                  ["/newsroom", "Newsroom"],
                  ["/press", "Press"],
                  ["/contact", "Start a conversation"],
                ].map(([href, label]) => (
                  <li key={href} className="w-fit">
                    <Link href={href} className="cursor-pointer transition-colors duration-300 hover:text-brand">
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex min-w-0 flex-col gap-4 lg:gap-6">
              <p className="font-caption text-xs uppercase tracking-wider opacity-50">Offices</p>
              <ul className="flex flex-col gap-4 py-[5px] text-base lg:gap-6">
                <li>New York</li>
                <li>San Francisco</li>
                <li>Lisbon</li>
              </ul>
            </div>
          </div>
          <div className="flex min-w-0 flex-col gap-4 lg:gap-6">
            <p className="font-caption text-xs uppercase tracking-wider opacity-50">Ask an AI about Tribe</p>
            <div className="flex flex-wrap items-center gap-3 py-[5px]">
              {ASK_AI.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Ask ${item.name} about Tribe`}
                  className="grid h-12 w-12 place-items-center rounded-lg border border-white/15 text-background-primary transition-colors duration-300 hover:border-brand hover:text-brand"
                >
                  <span className="font-caption text-[10px] uppercase">{item.name.slice(0, 2)}</span>
                </a>
              ))}
            </div>
            <div className="sr-only">
              {ASK_QUESTIONS.map((q) => (
                <p key={q}>{q}</p>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className="relative z-20 container mx-auto flex flex-col gap-4 px-5 pt-20 font-caption text-xs uppercase tracking-wider text-brand-light lg:flex-row lg:items-center lg:gap-0 lg:px-10">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 lg:flex-[1_0_0]">
          <span className="opacity-50">© 2026 Tribe AI</span>
          <Link href="/terms-of-service" className="opacity-50 transition-all duration-300 hover:text-brand hover:opacity-100">
            Terms of Service
          </Link>
          <Link href="/privacy-policy" className="opacity-50 transition-all duration-300 hover:text-brand hover:opacity-100">
            Privacy Policy
          </Link>
        </div>
        <div className="flex flex-wrap items-center gap-x-3">
          {SOCIAL_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="opacity-50 transition-all duration-300 hover:text-brand hover:opacity-100"
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
      <div className="container mx-auto px-5 pt-16 pb-4 lg:px-10 lg:pt-48">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/brand/wordmark-mono.svg" alt="Tribe AI wordmark logo" className="w-full mix-blend-screen" />
      </div>
    </footer>
  );
}
