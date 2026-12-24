import type { Metadata } from "next";
import { notFound } from "next/navigation";
import cases from "@/tribe/content/cases.json";
import { VISIBILITY } from "@/tribe/content/visibility";
import { CaseStudyVisual } from "@/tribe/components/CaseStudyVisual";
import { HtmlBody } from "@/tribe/components/HtmlBody";
import { PageHero } from "@/tribe/components/PageHero";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  if (!VISIBILITY.caseStudies) return [];
  return cases.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const item = cases.find((entry) => entry.slug === slug);
  if (!item) return {};
  return { title: item.seoTitle, description: item.description };
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  if (!VISIBILITY.caseStudies) notFound();
  const item = cases.find((entry) => entry.slug === slug);
  if (!item) notFound();
  return (
    <main className="case-study-hero relative isolate w-full">
      {item.bodyHtml ? (
        <>
          <CaseStudyVisual slug={item.slug} />
          <HtmlBody html={item.bodyHtml} />
        </>
      ) : (
        <PageHero eyebrow="Work" title={item.title} description={item.description} />
      )}
    </main>
  );
}
