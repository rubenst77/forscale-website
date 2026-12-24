import type { Metadata } from "next";
import { notFound } from "next/navigation";
import terms from "@/tribe/content/terms-of-service.json";
import { VISIBILITY } from "@/tribe/content/visibility";
import { HtmlBody } from "@/tribe/components/HtmlBody";

export const metadata: Metadata = {
  title: terms.seoTitle,
  description: terms.description,
};

export default function TermsPage() {
  if (!VISIBILITY.legalPages) notFound();
  return (
    <main className="w-full">
      <HtmlBody html={terms.bodyHtml} />
    </main>
  );
}
