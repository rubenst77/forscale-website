import type { Metadata } from "next";
import listing from "@/tribe/content/case-studies.json";
import { HtmlBody } from "@/tribe/components/HtmlBody";

export const metadata: Metadata = {
  title: listing.seoTitle,
  description: listing.description,
};

export default function CaseStudiesPage() {
  return (
    <main className="w-full">
      <HtmlBody html={listing.bodyHtml} />
    </main>
  );
}
