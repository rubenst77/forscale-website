"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { CustomEase } from "gsap/CustomEase";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FadeChars } from "@/tribe/components/FadeChars";
import { HomeCaption } from "@/tribe/components/HomeCaption";
import { Lissajous } from "@/tribe/components/Lissajous";
import { TribeButton } from "@/tribe/components/TribeButton";
import { ArticleCard, type ArticleCardData } from "@/tribe/components/ArticleCard";
import { ArrowDotsStatic } from "@/tribe/components/ArrowDots";
import {
  HOME_CLIENTS,
  HOME_MODEL,
  HOME_NEWS_LOGOS,
  HOME_PARTNERS,
  HOME_PARTNERS_COPY,
} from "@/tribe/content/home";
import { SITE } from "@/tribe/content/site";
import articles from "@/tribe/content/articles.json";
import { INSIGHTS } from "@/tribe/content/insights";
import { VISIBILITY } from "@/tribe/content/visibility";

function logoHeight(width: number, height: number, base: number, min: number) {
  const aspect = width > 0 && height > 0 ? width / height : 3;
  return Math.min(base, Math.max(min, base / Math.sqrt(aspect)));
}

function LogoMark({
  src,
  alt,
  width,
  height,
  hidden = false,
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
  hidden?: boolean;
}) {
  const displayH = logoHeight(width, height, 36, 13);
  return (
    <span
      aria-label={hidden ? undefined : alt}
      aria-hidden={hidden || undefined}
      role={hidden ? undefined : "img"}
      className="mr-24 inline-block shrink-0"
      style={{
        height: displayH,
        aspectRatio: `${width / height}`,
        backgroundColor: "#8A8276",
        maskImage: `url("${src}")`,
        maskRepeat: "no-repeat",
        maskPosition: "center",
        maskSize: "contain",
        WebkitMaskImage: `url("${src}")`,
        WebkitMaskRepeat: "no-repeat",
        WebkitMaskPosition: "center",
        WebkitMaskSize: "contain",
      }}
    />
  );
}

gsap.registerPlugin(CustomEase, ScrollTrigger);
const ctaEase = CustomEase.create("ctaEase", "M0,0 C0.625, 0.05, 0, 1 1,1");

const MODEL_FIGURES = [
  { animation: "scan" as const, rings: 3, duration: 8000 },
  { a: 4, b: 6, animation: "reveal" as const, duration: 5000 },
  { a: 1, b: 3, animation: "phase" as const, duration: 8000 },
];

function regionProgress(rect: DOMRect, innerHeight: number) {
  const span = rect.height - innerHeight;
  return span > 0 ? Math.min(-rect.top / span, 1) : 0;
}

export function HomePage() {
  const ctaRef = useRef<HTMLDivElement>(null);
  const [scrollHint, setScrollHint] = useState(true);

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
      setScrollHint(window.scrollY < 40);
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

  const featured: ArticleCardData[] = VISIBILITY.tribeArticles
    ? articles.slice(0, 3).map((article) => ({
        href: article.href,
        title: article.title,
        description: article.description,
        image: article.image,
        category: article.category,
        date: article.date,
        author: article.author,
      }))
    : INSIGHTS.map((item) => ({ title: item.title, image: item.image, category: item.category }));
  const marqueeClients =
    HOME_CLIENTS.length > 0 && HOME_CLIENTS.length < 8
      ? Array.from({ length: Math.ceil(8 / HOME_CLIENTS.length) }, () => HOME_CLIENTS).flat()
      : HOME_CLIENTS;

  return (
    <>
      <HomeCaption />
      <main className="container relative z-[1] flex flex-col px-5 lg:px-10">
        <section id="home" className="relative min-h-screen">
          <div className="sr-only">
            <h1>{SITE.heading}</h1>
          </div>
        </section>

        <section id="what-we-do" className="relative w-full" style={{ height: "208vh" }}>
          <div className="sr-only">
            <h2>{SITE.sentence}</h2>
          </div>
          <div
            ref={ctaRef}
            className="fixed bottom-16 left-0 z-[53] flex w-full justify-center"
            style={{ opacity: 0, pointerEvents: "none" }}
          >
            <TribeButton href="/contact">Start a conversation</TribeButton>
          </div>
        </section>

        <section id="model" className="relative mb-[30vh]">
          <div className="relative flex flex-col gap-4 lg:flex-row">
            <div className="lg:w-1/2">
              <div className="sticky top-[50vh] flex h-[70vh] max-h-140 max-w-md -translate-y-1/2 flex-col items-start justify-center gap-10 lg:max-h-160">
                <FadeChars
                  text={HOME_MODEL.title}
                  colorFlash
                  className="whitespace-pre-line font-serif text-3xl font-light leading-10 lg:text-5xl lg:leading-14"
                />
                <FadeChars
                  as="p"
                  variant="body"
                  colorFlash
                  text={HOME_MODEL.subtitle}
                  className="text-balance"
                />
              </div>
            </div>
            <div className="relative z-20 flex flex-col items-end gap-[60vh] pt-[60vh] text-pretty lg:w-1/2 lg:pt-[140vh]">
              {HOME_MODEL.cards.map((card, index) => (
                <div key={card.title} className="sticky top-[50vh] -translate-y-1/2 lg:w-4/5">
                  <div
                    data-model-card=""
                    className="flex h-[70vh] max-h-140 flex-col justify-between rounded-lg p-[30px] lg:max-h-160 lg:p-10"
                    style={{ backgroundColor: card.bg, color: card.fg }}
                  >
                    <Lissajous color={card.fg} dither grid uniformDots {...MODEL_FIGURES[index]} />
                    <FadeChars
                      as="h3"
                      colorFlash={false}
                      text={card.title}
                      className="font-serif text-4xl font-light"
                    />
                    <FadeChars as="p" variant="body" text={card.body} />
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
                    text={HOME_PARTNERS_COPY.title}
                    className="font-serif text-3xl font-light leading-10 lg:text-5xl lg:leading-14"
                  />
                  <FadeChars
                    as="p"
                    variant="body"
                    colorFlash
                    text={HOME_PARTNERS_COPY.body}
                  />
                </div>
                <div className="grid grid-cols-2 gap-0.5">
                  {HOME_PARTNERS.map((partner) => (
                    <div key={partner.name} className="grid aspect-square place-items-center overflow-hidden rounded-xl bg-white lg:aspect-4/3"
                      style={{ paddingInline: 16 }}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={partner.src} alt={partner.name} className="h-8 w-auto opacity-60 lg:h-10" style={{ maxWidth: "100%", objectFit: "contain" }} />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="articles" className="relative flex flex-col gap-12 pt-40 pb-20">
          <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-6">
            <div className="flex max-w-2xl flex-col gap-5">
              <FadeChars
                as="p"
                text="Insights"
                className="font-caption text-xs uppercase tracking-wider text-foreground-primary lg:text-sm"
              />
              <FadeChars text="Notes from the field." className="text-balance font-serif text-3xl font-light leading-tight lg:text-5xl" />
            </div>
            {VISIBILITY.tribeArticles ? (
            <Link href="/articles" className="inline-flex shrink-0 items-center gap-2 font-caption text-sm uppercase tracking-wider">
              View all insights
              <ArrowDotsStatic className="h-[15px] w-auto" />
            </Link>
            ) : null}
          </div>
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {featured.map((item) => (
              <ArticleCard key={item.title} item={item} />
            ))}
          </div>
        </section>

        {VISIBILITY.newsroom ? (
        <section id="newsroom" className="relative flex flex-col gap-12 pt-20 pb-40">
          <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-6">
            <div className="flex max-w-2xl flex-col gap-5">
              <FadeChars
                as="p"
                text="In the news"
                className="font-caption text-xs uppercase tracking-wider text-foreground-primary lg:text-sm"
              />
              <FadeChars
                text="Coverage and conversations from across the industry."
                className="text-balance font-serif text-3xl font-light leading-tight lg:text-5xl"
              />
            </div>
            <Link href="/newsroom" className="inline-flex shrink-0 items-center gap-2 font-caption text-sm uppercase tracking-wider">
              View all coverage
              <ArrowDotsStatic className="h-[15px] w-auto" />
            </Link>
          </div>
          <div className="grid grid-cols-3 gap-0.5 md:grid-cols-6">
            {HOME_NEWS_LOGOS.map((logo) => (
              <div key={logo.name} className="flex aspect-square items-center justify-center overflow-hidden rounded-xl bg-white lg:aspect-4/3">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={logo.src} alt={logo.name} className="h-6 w-auto opacity-60 lg:h-8" />
              </div>
            ))}
          </div>
        </section>
        ) : null}
      </main>

      <div
        className={`fixed inset-x-0 bottom-16 z-[54] transition-all duration-500 lg:bottom-8 ${
          scrollHint ? "translate-y-0 opacity-100" : "pointer-events-none -translate-y-2 opacity-0"
        }`}
      >
        <div className="container mx-auto px-6 lg:px-24">
          <div className="marquee-mask w-full overflow-hidden">
            <div className="marquee-track flex w-max items-center" style={{ animationDuration: "88s" }}>
              {[...marqueeClients, ...marqueeClients].map((client, index) => (
                <LogoMark
                  key={`${client.name}-${index}`}
                  src={client.src}
                  alt={client.name}
                  width={client.width}
                  height={client.height}
                  hidden={index >= marqueeClients.length}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      <div
        className={`fixed inset-x-0 bottom-4 z-[55] transition-all duration-500 lg:bottom-8 ${
          scrollHint ? "translate-y-0 opacity-100" : "pointer-events-none -translate-y-2 opacity-0"
        }`}
      >
        <div className="flex justify-center px-5 lg:container lg:mx-auto lg:justify-end lg:px-10">
          <button
            type="button"
            aria-label="Scroll down"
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
