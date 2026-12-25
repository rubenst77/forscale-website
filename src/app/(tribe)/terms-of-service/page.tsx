import type { Metadata } from "next";
import terms from "@/tribe/content/terms-of-service.json";
import { HtmlBody } from "@/tribe/components/HtmlBody";

export const metadata: Metadata = {
  title: terms.seoTitle,
  description: terms.description,
  alternates: { canonical: "/terms-of-service" },
};

export default function TermsPage() {
  return (
    <main className="w-full">
      <HtmlBody html={terms.bodyHtml} />
    </main>
  );
}
