import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MeetLink } from "@/components/pt/MeetLink";
import { caseStudies, getCaseStudy } from "@/content/work";
import { getService, pillarLabels, portfolioPage } from "@/content/pt/site";
import { bookHref } from "@/lib/contact/validate";
import { buildPtMetadata } from "@/lib/seo/pt";
import styles from "@/components/pt/page.module.css";

export function generateStaticParams() {
  return caseStudies.map((item) => ({ slug: item.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<ReturnType<typeof buildPtMetadata>> {
  const { slug } = await params;
  const item = getCaseStudy(slug);
  if (!item) return { title: "Projeto não encontrado" };
  return buildPtMetadata({
    title: `${item.title} • ForScale`,
    description: item.change,
    path: `/portfolio/${item.slug}`,
  });
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = getCaseStudy(slug);
  if (!item) notFound();
  const service = getService(item.pillar);

  return (
    <article className={`container-wide ${styles.page}`}>
      <p className={styles.kicker}>
        {item.client} · {pillarLabels[item.pillar]}
      </p>
      <h1 className={styles.h1}>{item.title}</h1>
      <Image src={item.image.src} alt={item.image.alt} width={1600} height={1000} style={{ width: "100%", height: "auto" }} />
      <section className={styles.block}>
        <h2>Ponto de partida</h2>
        <p className={styles.lead}>{item.startingPoint}</p>
      </section>
      <section className={styles.block}>
        <h2>Solução entregue</h2>
        <p className={styles.lead}>{item.delivered}</p>
      </section>
      <section className={styles.block}>
        <h2>O que passou a ser possível</h2>
        <p className={styles.lead}>{item.change}</p>
      </section>
      {item.testimonial ? (
        <blockquote className={styles.block}>
          <p>{item.testimonial.quote}</p>
          <footer>
            {item.testimonial.name}, {item.testimonial.role}
          </footer>
        </blockquote>
      ) : null}
      <p>
        <Link href={service.path}>{pillarLabels[item.pillar]}</Link>
      </p>
      <div className={styles.actions}>
        <MeetLink href={bookHref(item.pillar)}>{portfolioPage.cta}</MeetLink>
      </div>
    </article>
  );
}
