import type { Metadata } from "next";
import { notFound } from "next/navigation";
import listing from "@/tribe/content/case-studies.json";
import { VISIBILITY } from "@/tribe/content/visibility";
import { HtmlBody } from "@/tribe/components/HtmlBody";

export const metadata: Metadata = {
  title: listing.seoTitle,
  description: listing.description,
};

export default function CaseStudiesPage() {
  if (!VISIBILITY.caseStudies) notFound();
  return (
    <main className="w-full">
      <HtmlBody html={listing.bodyHtml} />
    </main>
  );
}
