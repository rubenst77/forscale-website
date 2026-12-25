import { Fragment } from "react";
import { AboutCanvas } from "@/components/AboutCanvas";
import { Button } from "@/components/Button";
import { FadeChars } from "@/components/FadeChars";
import { getDictionary } from "@/content/locales";
import { PAGES, type Locale } from "@/lib/i18n";

const HERO_TEXT = "font-serif font-light text-4xl lg:text-5xl leading-[1.15] text-balance";

/** Word spans, the markup that the scroll text effect (HtmlFade) picks up. */
function Words({ text }: { text: string }) {
  // The words must be direct children: the effect treats their parent as the paragraph.
  return text.split(" ").map((word, index) => (
    <Fragment key={`${word}-${index}`}>
      {index > 0 ? " " : null}
      <span className="inline-block whitespace-nowrap">{word}</span>
    </Fragment>
  ));
}

export function AboutPage({ locale }: { locale: Locale }) {
  const { about: t, booking } = getDictionary(locale);
  const years = t.timeline.flatMap((chapter) => chapter.items);
  return (
    <main className="relative w-full">
      <AboutCanvas timeline={t.timeline} />
      <div id="about-hero" className="relative w-full">
        <div aria-hidden="true" className="pointer-events-none relative h-screen w-full overflow-hidden lg:hidden">
          <canvas className="h-full w-full" />
        </div>
        <div aria-hidden="true" className="pointer-events-none relative hidden h-screen w-full lg:block">
          <div className="absolute inset-x-0 top-0 h-[185vh]">
            <canvas className="h-full w-full" />
          </div>
        </div>
        <div className="relative z-10 -mt-[100vh]">
          <section className="about-intro container mx-auto px-5 pb-[20vh] lg:px-10 lg:pb-[22vh]">
            <div className="flex max-w-[21rem] flex-col gap-8 sm:max-w-[40rem]">
              <p className="about-eyebrow font-caption uppercase tracking-wider text-foreground-primary">
                <Words text={t.eyebrow} />
              </p>
              <div className="flex flex-col gap-6">
                <h1 data-fade-visible="true" className={`${HERO_TEXT} text-foreground-primary`}>
                  <Words text={t.title} />
                </h1>
                {t.paragraphs.map((paragraph) => (
                  <p key={paragraph} className={`${HERO_TEXT} text-foreground-primary/40`}>
                    <Words text={paragraph} />
                  </p>
                ))}
              </div>
            </div>
          </section>

          <section id="about-timeline" className="py-2 lg:py-4">
            <h2 className="sr-only">{t.timelineLabel}</h2>
            <div className="relative" style={{ height: `${48 * (years.length - 2) + 126}vh` }}>
              <div className="sticky top-0 h-screen overflow-hidden">
                <canvas aria-hidden="true" className="absolute inset-0 h-full w-full" />
                <div aria-hidden="true">
                  {years.map((item) => (
                    <span
                      key={item.year}
                      className="pointer-events-none absolute left-0 top-0 font-caption text-[10px] uppercase leading-none tracking-wider will-change-transform lg:text-xs"
                      style={{ opacity: 0 }}
                    >
                      {item.year}
                    </span>
                  ))}
                </div>
                <div className="absolute inset-x-0 top-[31%] mx-auto flex max-w-3xl flex-col items-center px-6 text-center">
                  <h3 className="text-pretty font-serif font-light text-3xl leading-[1.2] text-foreground-primary lg:text-5xl">
                    {t.timeline[0].title}
                  </h3>
                </div>
                <div className="absolute inset-x-0 top-[59%] mx-auto flex max-w-[19.5rem] flex-col items-center px-4 text-center sm:max-w-2xl sm:px-6">
                  <p className="text-balance font-serif font-light text-xl leading-[1.2] text-foreground-primary/40 lg:text-3xl">
                    {years[0].text}
                  </p>
                </div>
              </div>
            </div>
          </section>

          <section className="about-closing container mx-auto px-5 lg:px-10">
            <FadeChars text={t.closing} className="text-balance font-serif font-light" />
            <Button href={PAGES.contact[locale]} className="btn-large">
              {booking.label}
            </Button>
            <p className="consult-note">{booking.note}</p>
          </section>
        </div>
      </div>
    </main>
  );
}
