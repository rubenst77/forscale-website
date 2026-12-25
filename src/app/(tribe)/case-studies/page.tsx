import type { Metadata } from "next";
import { FadeChars } from "@/tribe/components/FadeChars";
import { JsonLd } from "@/tribe/components/JsonLd";
import { WorkCard } from "@/tribe/components/WorkCard";
import { workListJsonLd } from "@/tribe/content/structured-data";
import { WORK, WORK_LISTING } from "@/tribe/content/work";

export const metadata: Metadata = {
  title: WORK_LISTING.seoTitle,
  description: WORK_LISTING.description,
  alternates: { canonical: "/case-studies" },
  openGraph: {
    type: "website",
    url: "/case-studies",
    siteName: "ForScale AI",
    title: WORK_LISTING.seoTitle,
    description: WORK_LISTING.description,
    images: ["/opengraph.png"],
  },
};

export default function WorkPage() {
  const [first, ...rest] = WORK;
  return (
    <main className="w-full">
      <JsonLd data={workListJsonLd()} />
      <section className="container mx-auto flex max-w-4xl flex-col items-center gap-6 px-5 pt-[160px] pb-16 text-center lg:px-10">
        <p className="font-caption text-xs uppercase tracking-wider">{WORK_LISTING.title}</p>
        <FadeChars
          as="h1"
          introOnMount
          text={WORK_LISTING.heading}
          className="text-balance font-serif text-4xl font-light leading-[1.2] lg:text-6xl"
        />
      </section>
      <section className="work-list container mx-auto px-5 lg:px-10">
        <WorkCard project={first} wide />
        {rest.map((project) => (
          <WorkCard key={project.slug} project={project} />
        ))}
      </section>
    </main>
  );
}
