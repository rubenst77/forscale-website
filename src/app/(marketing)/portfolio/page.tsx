import Image from "next/image";
import Link from "next/link";
import { caseStudies, type CasePillar } from "@/content/work";
import { MeetLink } from "@/components/pt/MeetLink";
import { pillarLabels, portfolioPage, services } from "@/content/pt/site";
import { bookHref } from "@/lib/contact/validate";
import { buildPtMetadata } from "@/lib/seo/pt";
import styles from "@/components/pt/page.module.css";

const hasPublishedProjects = caseStudies.length > 0;
const demonstrations = {
  title: "Demonstrações de soluções • ForScale",
  description: "Experimente demonstrações com dados fictícios e veja como as soluções podem funcionar na sua empresa.",
  heading: "Veja como pode funcionar",
  intro: "Experimente demonstrações com dados fictícios: acompanhar um pedido, organizar contactos ou reunir informação num relatório.",
};

export const metadata = buildPtMetadata({
  title: hasPublishedProjects ? portfolioPage.title : demonstrations.title,
  description: hasPublishedProjects ? portfolioPage.description : demonstrations.description,
  path: "/portfolio",
  index: hasPublishedProjects,
});

function isPillar(value: string | undefined): value is CasePillar {
  return services.some((service) => service.id === value);
}

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ area?: string }>;
}) {
  const { area } = await searchParams;
  const pillars = [...new Set(caseStudies.map((item) => item.pillar))];
  const active = isPillar(area) && pillars.includes(area) ? area : "";
  const visible = active ? caseStudies.filter((item) => item.pillar === active) : caseStudies;

  return (
    <article className={`container-wide ${styles.page}`}>
      <h1 className={styles.h1}>{hasPublishedProjects ? portfolioPage.h1 : demonstrations.heading}</h1>
      <p className={styles.lead}>{hasPublishedProjects ? portfolioPage.intro : demonstrations.intro}</p>
      {pillars.length > 1 ? (
        <nav className={styles.filters} aria-label="Filtrar projetos">
          <Link href="/portfolio" aria-current={active ? undefined : "true"}>
            Todos
          </Link>
          {pillars.map((pillar) => (
            <Link key={pillar} href={`/portfolio?area=${pillar}`} aria-current={active === pillar ? "true" : undefined}>
              {pillarLabels[pillar]}
            </Link>
          ))}
        </nav>
      ) : null}
      {visible.length > 0 ? (
        <div className={styles.caseGrid}>
          {visible.map((item) => (
            <article key={item.slug} className={styles.case}>
              <Image src={item.image.src} alt={item.image.alt} width={1600} height={1000} style={{ width: "100%", height: "auto" }} />
              <div>
                <p className={styles.kicker}>
                  {item.client} · {pillarLabels[item.pillar]}
                </p>
                <h2>
                  <Link href={`/portfolio/${item.slug}`}>{item.title}</Link>
                </h2>
                <p className={styles.lead}>{item.delivered}</p>
                <p className={styles.lead}>{item.change}</p>
              </div>
            </article>
          ))}
        </div>
      ) : null}
      <div className={styles.actions}>
        {!hasPublishedProjects ? <Link href="/exemplos" className="btn btn-outline">Experimentar demonstrações</Link> : null}
        <MeetLink href={bookHref()}>{hasPublishedProjects ? portfolioPage.cta : "Falar sobre o meu projeto"}</MeetLink>
      </div>
    </article>
  );
}
