import type { Metadata } from "next";
import { notFound } from "next/navigation";
import careers from "@/tribe/content/careers.json";
import { VISIBILITY } from "@/tribe/content/visibility";
import { HtmlBody } from "@/tribe/components/HtmlBody";
import { PageHero } from "@/tribe/components/PageHero";
import { TribeButton } from "@/tribe/components/TribeButton";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  if (!VISIBILITY.careers) return [];
  return careers.map((job) => ({ slug: job.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const job = careers.find((item) => item.slug === slug);
  if (!job) return {};
  return { title: job.seoTitle, description: job.description };
}

export default async function CareerPage({ params }: Props) {
  const { slug } = await params;
  if (!VISIBILITY.careers) notFound();
  const job = careers.find((item) => item.slug === slug);
  if (!job) notFound();
  return (
    <main className="w-full">
      {job.bodyHtml ? (
        <HtmlBody html={job.bodyHtml} />
      ) : (
        <>
          <PageHero eyebrow="Careers" title={job.title} description={job.description} />
          <div className="container mx-auto px-5 pb-28 lg:px-10">
            <TribeButton href="/contact">Start a conversation</TribeButton>
          </div>
        </>
      )}
    </main>
  );
}
