"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { FadeChars } from "@/tribe/components/FadeChars";
import { Lissajous } from "@/tribe/components/Lissajous";
import { OrbitalCanvas } from "@/tribe/components/OrbitalCanvas";
import { TribeButton } from "@/tribe/components/TribeButton";
import { ArticleCard } from "@/tribe/components/ArticleCard";
import { ArrowDotsStatic } from "@/tribe/components/ArrowDots";
import {
  HOME_CLIENTS,
  HOME_MODEL,
  HOME_NEWS_LOGOS,
  HOME_PARTNERS,
} from "@/tribe/content/home";
import { SITE } from "@/tribe/content/site";
import articles from "@/tribe/content/articles.json";

function LogoMark({
  src,
  alt,
  width,
  height,
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
}) {
  const displayH = 13;
  return (
    <span
      aria-label={alt}
      role="img"
      className="inline-block shrink-0"
      style={{
        height: displayH,
        width: (width / height) * displayH,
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

export function HomePage() {
  const [ctaVisible, setCtaVisible] = useState(false);
  const [scrollHint, setScrollHint] = useState(true);

  useEffect(() => {
    const onScroll = () => {
      const section = document.getElementById("what-we-do");
      if (section) {
        const rect = section.getBoundingClientRect();
        const progress = 1 - rect.bottom / (rect.height + window.innerHeight);
        setCtaVisible(progress > 0.15 && progress < 0.85);
      }
      setScrollHint(window.scrollY < 40);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const featured = articles.slice(0, 3);

  return (
    <>
      <OrbitalCanvas heading={SITE.heading} caption={SITE.caption.toUpperCase()} scrollHeading={SITE.sentence} />
      <main className="container relative z-[1] flex flex-col px-5 lg:px-10">
        <section id="home" className="relative min-h-screen">
          <div className="sr-only">
            <h1>{SITE.heading}</h1>
            <p>{SITE.caption}</p>
          </div>
          <div className="absolute inset-x-0 bottom-16 flex flex-col items-center gap-8 lg:bottom-20">
            <div className="flex w-full flex-wrap items-center justify-center gap-x-6 gap-y-4 overflow-hidden opacity-80 lg:flex-nowrap lg:gap-x-12">
              {HOME_CLIENTS.map((client) => (
                <LogoMark
                  key={client.name}
                  src={client.src}
                  alt={`${client.name} logo`}
                  width={client.width}
                  height={client.height}
                />
              ))}
            </div>
          </div>
        </section>

        <section id="what-we-do" className="relative w-full" style={{ height: "208vh" }}>
          <div className="sr-only">
            <h2>{SITE.sentence}</h2>
          </div>
          <div
            className="fixed bottom-16 left-0 z-10 flex w-full justify-center"
            style={{ opacity: ctaVisible ? 1 : 0, pointerEvents: ctaVisible ? "auto" : "none", transition: "opacity 0.6s" }}
          >
            <TribeButton href="/contact">Start a conversation</TribeButton>
          </div>
        </section>

        <section id="model" className="relative mb-[30vh]">
          <div className="relative flex flex-col gap-4 lg:flex-row">
            <div className="lg:w-1/2">
              <div className="sticky top-[50vh] flex h-[70vh] max-h-140 -translate-y-1/2 flex-col items-start justify-center gap-10 lg:max-h-160">
                <FadeChars
                  text={HOME_MODEL.title}
                  className="max-w-md whitespace-pre-line font-serif text-3xl font-light leading-10 lg:text-5xl lg:leading-14"
                />
                <p className="max-w-md text-balance text-foreground-primary/80">{HOME_MODEL.subtitle}</p>
              </div>
            </div>
            <div className="relative z-20 flex flex-col items-end gap-[60vh] pt-[60vh] text-pretty lg:w-1/2 lg:pt-[140vh]">
              {HOME_MODEL.cards.map((card) => (
                <div key={card.title} className="sticky top-[50vh] -translate-y-1/2 lg:w-4/5">
                  <div
                    className="relative flex h-[70vh] max-h-140 flex-col justify-between rounded-lg p-[30px] lg:max-h-160 lg:p-10"
                    style={{ backgroundColor: card.bg, color: card.fg }}
                  >
                    <Lissajous color={card.fg} />
                    <div className="flex flex-col gap-6">
                      <h3 className="font-serif text-4xl font-light">{card.title}</h3>
                      <p className="pr-0 lg:pr-8">{card.body}</p>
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
                    text="Deep partnerships with the frontier."
                    className="font-serif text-3xl font-light leading-10 lg:text-5xl lg:leading-14"
                  />
                  <p>
                    We work directly with the labs building today&apos;s best models — and engineer the systems that make them work at enterprise scale.
                  </p>
                </div>
                <div className="grid grid-cols-2 gap-0.5">
                  {HOME_PARTNERS.map((partner) => (
                    <div key={partner.name} className="grid aspect-square place-items-center overflow-hidden rounded-xl bg-white lg:aspect-4/3">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={partner.src} alt={partner.name} className="h-8 w-auto opacity-60 lg:h-10" />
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
              <p className="font-caption text-xs uppercase tracking-wider lg:text-sm">Insights</p>
              <FadeChars text="Notes from the field." className="text-balance font-serif text-3xl font-light leading-tight lg:text-5xl" />
            </div>
            <Link href="/articles" className="inline-flex shrink-0 items-center gap-2 font-caption text-sm uppercase tracking-wider">
              View all insights
              <ArrowDotsStatic className="h-[15px] w-auto" />
            </Link>
          </div>
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {featured.map((article) => (
              <ArticleCard
                key={article.slug}
                item={{
                  href: article.href,
                  title: article.title,
                  description: article.description,
                  image: article.image,
                  category: article.category,
                  date: article.date,
                  author: article.author,
                }}
              />
            ))}
          </div>
        </section>

        <section id="newsroom" className="relative flex flex-col gap-12 pt-20 pb-40">
          <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-6">
            <div className="flex max-w-2xl flex-col gap-5">
              <p className="font-caption text-xs uppercase tracking-wider lg:text-sm">In the news</p>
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
      </main>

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
