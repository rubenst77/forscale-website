"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { CustomEase } from "gsap/CustomEase";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FadeChars } from "@/components/FadeChars";
import { HomeCaption } from "@/components/HomeCaption";
import { Lissajous } from "@/components/Lissajous";
import { Button } from "@/components/Button";
import { useAtTop } from "@/components/useAtTop";
import { ArrowDotsStatic } from "@/components/ArrowDots";
import type { Dictionary } from "@/content/locales";
import { PAGES, type Locale } from "@/lib/i18n";
import { XLEAD_URL } from "@/lib/constants";

const TOOLS = [
  { name: "OpenAI", src: "/brand/tools/openai.svg" },
  { name: "Claude", src: "/brand/tools/claude.svg" },
  { name: "Google", src: "/brand/tools/google.svg" },
  { name: "Odoo", src: "/brand/tools/odoo-logo.svg" },
];

gsap.registerPlugin(CustomEase, ScrollTrigger);
const ctaEase = CustomEase.create("ctaEase", "M0,0 C0.625, 0.05, 0, 1 1,1");

const CARDS = [
  { key: "marketing", bg: "#1c2b4f", fg: "#f8d3c3", figure: { animation: "scan" as const, rings: 3, duration: 8000 } },
  { key: "operations", bg: "#c94b2f", fg: "#fffdfa", figure: { a: 4, b: 6, animation: "reveal" as const, duration: 5000 } },
  { key: "tools", bg: "#f4a28b", fg: "#4a1a10", figure: { a: 1, b: 3, animation: "phase" as const, duration: 8000 } },
] as const;

function regionProgress(rect: DOMRect, innerHeight: number) {
  const span = rect.height - innerHeight;
  return span > 0 ? Math.min(-rect.top / span, 1) : 0;
}

type HomePageProps = { locale: Locale; t: Dictionary["home"]; site: Dictionary["site"]; booking: Dictionary["booking"] };

export function HomePage({ locale, t, site, booking }: HomePageProps) {
  const ctaRef = useRef<HTMLDivElement>(null);
  const { atTop: scrollHint, instant } = useAtTop();

  useEffect(() => {
    let frame = 0;
    let visible = false;
    const tick = () => {
      const section = document.getElementById("what-we-do");
      const cta = ctaRef.current;
      if (section && cta) {
        const progress = regionProgress(section.getBoundingClientRect(), window.innerHeight);
        const next = progress >= -40 / 108 && progress < 0.9;
        if (next !== visible) {
          visible = next;
          if (next) {
            gsap.fromTo(
              cta,
              { opacity: 0, y: 14 },
              { opacity: 1, y: 0, duration: 0.6, delay: 0.3, ease: ctaEase, overwrite: true },
            );
          } else {
            gsap.to(cta, { opacity: 0, y: -14, duration: 0.6, ease: ctaEase, overwrite: true });
          }
          cta.style.pointerEvents = next ? "auto" : "none";
        }
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    const cards = Array.from(document.querySelectorAll<HTMLElement>("[data-model-card]"));
    const tweens = cards.slice(0, -1).map((card, index) =>
      gsap.fromTo(
        card,
        { scale: 1 },
        {
          scale: 0.95,
          ease: "none",
          transformOrigin: "center center",
          scrollTrigger: {
            trigger: cards[index + 1],
            start: "top bottom",
            end: "top center",
            scrub: true,
          },
        },
      ),
    );
    return () => {
      tweens.forEach((tween) => {
        tween.scrollTrigger?.kill();
        tween.kill();
      });
    };
  }, []);

  return (
    <>
      <HomeCaption text={site.caption} />
      <main className="container relative z-[1] flex flex-col px-5 lg:px-10">
        <section id="home" className="relative min-h-screen">
          <div className="sr-only">
            <h1>{site.heading}</h1>
          </div>
        </section>

        <section id="what-we-do" className="relative w-full" style={{ height: "208vh" }}>
          <div className="sr-only">
            <h2>{site.sentence}</h2>
          </div>
          <div
            ref={ctaRef}
            className="fixed bottom-16 left-0 z-[53] flex w-full justify-center"
            style={{ opacity: 0, pointerEvents: "none" }}
          >
            <Button href={PAGES.contact[locale]}>{booking.label}</Button>
          </div>
        </section>

        <section id="model" className="relative mb-[30vh]">
          <div className="relative flex flex-col gap-4 lg:flex-row">
            <div className="lg:w-1/2">
              <div className="sticky top-[50vh] flex h-[70vh] max-h-140 max-w-md -translate-y-1/2 flex-col items-start justify-center gap-10 lg:max-h-160">
                <FadeChars
                  text={t.model.title}
                  colorFlash
                  className="whitespace-pre-line font-serif text-3xl font-light leading-10 lg:text-5xl lg:leading-14"
                />
                <FadeChars
                  as="p"
                  variant="body"
                  colorFlash
                  text={t.model.subtitle}
                  className="text-balance"
                />
              </div>
            </div>
            <div className="relative z-20 flex flex-col items-end gap-[60vh] pt-[60vh] text-pretty lg:w-1/2 lg:pt-[140vh]">
              {CARDS.map((card) => (
                <div key={card.key} className="sticky top-[50vh] -translate-y-1/2 lg:w-4/5">
                  <div
                    data-model-card=""
                    className="flex h-[70vh] max-h-140 flex-col justify-between rounded-lg p-[30px] lg:max-h-160 lg:p-10"
                    style={{ backgroundColor: card.bg, color: card.fg }}
                  >
                    <Lissajous color={card.fg} dither grid uniformDots {...card.figure} />
                    <FadeChars
                      as="h3"
                      colorFlash={false}
                      text={t.model[card.key].title}
                      className="text-balance font-serif text-4xl font-light"
                    />
                    <div className="flex flex-col items-start gap-6">
                      <FadeChars as="p" variant="body" text={t.model[card.key].body} />
                      {card.key === "marketing" ? (
                        <Button href={XLEAD_URL} variant="outline-light">
                          {t.model.marketing.link}
                        </Button>
                      ) : null}
                    </div>
                  </div>
                </div>
              ))}
              <div aria-hidden="true" className="h-[20vh] shrink-0" />
            </div>
          </div>
        </section>

        <section id="partners" className="relative mb-[30vh] flex flex-col gap-4 pt-40 lg:flex-row">
          <div className="hidden lg:block lg:w-1/2" />
          <div className="flex flex-1 flex-col lg:w-1/2 lg:items-end">
            <div className="lg:w-4/5">
              <div className="flex w-full flex-col gap-16">
                <div className="flex max-w-md flex-col gap-10">
                  <FadeChars
                    text={t.partners.title}
                    className="font-serif text-3xl font-light leading-10 lg:text-5xl lg:leading-14"
                  />
                  <FadeChars
                    as="p"
                    variant="body"
                    colorFlash
                    text={t.partners.body}
                  />
                </div>
                <div className="grid grid-cols-2 gap-0.5">
                  {TOOLS.map((partner) => (
                    <div key={partner.name} className="grid aspect-square place-items-center overflow-hidden rounded-xl bg-white lg:aspect-4/3"
                      style={{ paddingInline: 16 }}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={partner.src} alt={partner.name} loading="lazy" className="h-8 w-auto opacity-60 " style={{ maxWidth: "min(100%, 132px)", opacity: 0.8, objectFit: "contain" }} />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* The canvas fades out when #articles enters, so the id stays. */}
        <section id="articles" className="consult" aria-labelledby="consult-title">
          <div className="consult-panel">
            <div className="consult-top">
              <div className="consult-title">
                <FadeChars
                  as="p"
                  text={t.consultation.eyebrow}
                  className="font-caption text-xs uppercase tracking-wider text-foreground-primary lg:text-sm"
                />
                <div id="consult-title">
                  <FadeChars
                    text={t.consultation.title}
                    className="text-balance font-serif text-3xl font-light leading-tight lg:text-5xl"
                  />
                </div>
              </div>
              <div className="consult-lead">
                <FadeChars as="p" variant="body" colorFlash text={t.consultation.body} />
                <Button href={PAGES.contact[locale]} className="btn-large">
                  {booking.label}
                </Button>
                <p className="consult-note">{booking.note}</p>
              </div>
            </div>
            <ol className="consult-steps">
              {t.consultation.steps.map((step) => (
                <li key={step.title}>
                  <FadeChars as="h3" variant="body" colorFlash text={step.title} className="font-serif text-2xl font-light leading-tight" />
                  <FadeChars as="p" variant="body" text={step.body} />
                </li>
              ))}
            </ol>
          </div>
          <nav className="consult-links" aria-label={t.links.label}>
            {([{ ...t.links.work, href: PAGES.work[locale] }, { ...t.links.news, href: PAGES.news[locale] }]).map((link) => (
              <Link key={link.href} href={link.href}>
                <span>
                  <strong>{link.title}</strong>
                  <small>{link.body}</small>
                </span>
                <ArrowDotsStatic className="h-[22px] w-auto" />
              </Link>
            ))}
          </nav>
        </section>
      </main>

      <div
        style={instant ? { transition: "none" } : undefined}
        className={`fixed inset-x-0 bottom-16 z-[54] transition-all duration-500 lg:bottom-8 ${
          scrollHint ? "translate-y-0 opacity-100" : "pointer-events-none -translate-y-2 opacity-0"
        }`}
      >
        <div className="container mx-auto px-6 lg:px-24">
          <div className="marquee-mask w-full overflow-hidden">
            <div className="marquee-track flex w-max items-center" style={{ animationDuration: "88s", animationPlayState: scrollHint ? "running" : "paused" }}>
              {[...t.words, ...t.words].map((word, index) => (
                <span key={`${word}-${index}`} aria-hidden={index >= t.words.length || undefined} className="marquee-word">
                  {word}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div
        style={instant ? { transition: "none" } : undefined}
        className={`fixed inset-x-0 bottom-4 z-[55] transition-all duration-500 lg:bottom-8 ${
          scrollHint ? "translate-y-0 opacity-100" : "pointer-events-none -translate-y-2 opacity-0"
        }`}
      >
        <div className="flex justify-center px-5 lg:container lg:mx-auto lg:justify-end lg:px-10">
          <button
            type="button"
            aria-label={t.scrollDown}
            className="flex h-[30px] w-[30px] cursor-pointer items-center justify-center rounded-full border border-foreground-primary/15 text-foreground-primary/70 transition-colors duration-200 hover:border-brand hover:text-brand lg:h-12 lg:w-12 lg:translate-x-[12.5px]"
            onClick={() => {
              const top = window.innerHeight * 0.9;
              const lenis = (window as Window & { __lenis?: { scrollTo: (n: number, o: { duration: number }) => void } }).__lenis;
              if (lenis) lenis.scrollTo(top, { duration: 1.2 });
              else window.scrollTo({ top, behavior: "smooth" });
            }}
          >
            <ArrowDotsStatic className="h-[10px] w-auto rotate-90 lg:h-[16px]" />
          </button>
        </div>
      </div>
    </>
  );
}
