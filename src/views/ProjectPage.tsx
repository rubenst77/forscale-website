import { notFound } from "next/navigation";
import { ArticleBody } from "@/components/ArticleBody";
import { Button } from "@/components/Button";
import { FadeChars } from "@/components/FadeChars";
import { JsonLd } from "@/components/JsonLd";
import { WorkCard } from "@/components/WorkCard";
import { WorkFigure } from "@/components/WorkFigure";
import { getDictionary } from "@/content/locales";
import { getProject, getWork } from "@/content/work";
import { PAGES, type Locale } from "@/lib/i18n";
import { projectJsonLd } from "@/lib/structured-data";

export function ProjectPage({ locale, slug }: { locale: Locale; slug: string }) {
  const { work: t, booking } = getDictionary(locale);
  const project = getProject(slug, locale);
  if (!project) notFound();
  const others = getWork(locale).filter((item) => item.slug !== project.slug);

  return (
    <main className="work-page relative isolate w-full">
      <JsonLd data={projectJsonLd(project, locale)} />
      <article>
        <header className="work-hero container mx-auto px-5 lg:px-10">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={project.art} alt="" loading="lazy" className="work-hero-art" />
          <div className="work-hero-text">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={project.logo.src}
              alt={project.client}
              width={project.logo.width}
              height={project.logo.height}
              className="work-hero-logo"
            />
            <FadeChars
              as="h1"
              introOnMount
              text={project.title}
              className="text-balance font-serif text-[clamp(2.25rem,4.4vw,3.75rem)] font-light leading-[1.15]"
            />
            <p className="max-w-[660px] font-sans text-[16px] leading-[1.75] text-foreground-primary/90 lg:text-[18px]">{project.intro}</p>
          </div>
          <dl className="work-metrics">
            {project.metrics.map((metric) => (
              <div key={metric.text}>
                <dt className="font-serif font-light">{metric.value}</dt>
                <dd>{metric.text}</dd>
              </div>
            ))}
          </dl>
        </header>

        <section className="work-statement bg-foreground-primary text-background-primary">
          <div className="container mx-auto px-5 lg:px-10">
            <FadeChars as="p" text={project.statement} colorFlash={false} className="text-balance font-serif font-light" />
          </div>
        </section>

        <div className="work-layout container mx-auto px-5 lg:px-10">
          <aside>
            <dl className="work-facts">
              {project.facts.map(([name, value]) => (
                <div key={name}>
                  <dt className="font-caption uppercase tracking-wider">{name}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
              {project.link ? (
                <div>
                  <dt className="font-caption uppercase tracking-wider">{t.website}</dt>
                  <dd>
                    <a href={project.link.href} target="_blank" rel="noopener noreferrer">
                      {project.link.label}
                    </a>
                  </dd>
                </div>
              ) : null}
            </dl>
          </aside>
          <div className="news-prose work-prose">
            {project.sections.map((section) => (
              <section key={section.title}>
                <h2>{section.title}</h2>
                <ArticleBody markdown={section.body} locale={locale} />
                {section.figure ? <WorkFigure figure={section.figure} /> : null}
              </section>
            ))}
          </div>
        </div>
      </article>

      <section className="container mx-auto px-5 lg:px-10">
        <div className="news-cta">
          <h2 className="text-balance font-serif text-3xl font-light leading-tight lg:text-5xl">{t.ctaTitle}</h2>
          <div>
            <p>{t.ctaBody}</p>
            <Button href={PAGES.contact[locale]} variant="outline-light">
              {booking.label}
            </Button>
          </div>
        </div>
      </section>

      <section className="container mx-auto px-5 pt-24 lg:px-10">
        <h2 className="font-serif text-3xl font-light lg:text-5xl">{t.more}</h2>
      </section>
      <section className="work-list work-list-more container mx-auto px-5 lg:px-10">
        {others.map((item) => (
          <WorkCard key={item.slug} project={item} />
        ))}
      </section>
    </main>
  );
}
