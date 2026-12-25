import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArticleBody } from "@/tribe/components/ArticleBody";
import { FadeChars } from "@/tribe/components/FadeChars";
import { JsonLd } from "@/tribe/components/JsonLd";
import { TribeButton } from "@/tribe/components/TribeButton";
import { WorkCard } from "@/tribe/components/WorkCard";
import { WorkFigure } from "@/tribe/components/WorkFigure";
import { BOOKING_LABEL, CONTACT_PATH } from "@/tribe/content/booking";
import { projectJsonLd } from "@/tribe/content/structured-data";
import { WORK, getProject } from "@/tribe/content/work";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return WORK.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  const image = `/work/${project.slug}-og.jpg`;
  return {
    title: `${project.seoTitle} | ForScale AI`,
    description: project.seoDescription,
    alternates: { canonical: project.href },
    openGraph: {
      type: "article",
      url: project.href,
      siteName: "ForScale AI",
      title: project.seoTitle,
      description: project.seoDescription,
      images: [{ url: image, width: 1200, height: 630, alt: project.title }],
    },
    twitter: { card: "summary_large_image", title: project.seoTitle, description: project.seoDescription, images: [image] },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();
  const others = WORK.filter((item) => item.slug !== project.slug);

  return (
    <main className="work-page relative isolate w-full">
      <JsonLd data={projectJsonLd(project)} />
      <article>
        <header className="work-hero container mx-auto px-5 lg:px-10">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`/work/${project.slug}.svg`} alt="" className="work-hero-art" />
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
                  <dt className="font-caption uppercase tracking-wider">Website</dt>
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
                <ArticleBody markdown={section.body} />
                {section.figure ? <WorkFigure figure={section.figure} /> : null}
              </section>
            ))}
          </div>
        </div>
      </article>

      <section className="container mx-auto px-5 lg:px-10">
        <div className="news-cta">
          <h2 className="text-balance font-serif text-3xl font-light leading-tight lg:text-5xl">What would you like to automate?</h2>
          <div>
            <p>Tell us how your company works today. In a free consultation, we show you where AI fits and where to start.</p>
            <TribeButton href={CONTACT_PATH} variant="outline-light">
              {BOOKING_LABEL}
            </TribeButton>
          </div>
        </div>
      </section>

      <section className="container mx-auto px-5 pt-24 lg:px-10">
        <h2 className="font-serif text-3xl font-light lg:text-5xl">More of our work</h2>
      </section>
      <section className="work-list work-list-more container mx-auto px-5 lg:px-10">
        {others.map((item) => (
          <WorkCard key={item.slug} project={item} />
        ))}
      </section>
    </main>
  );
}
