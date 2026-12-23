import type { Metadata } from "next";
import newsroom from "@/tribe/content/newsroom.json";
import { HtmlBody } from "@/tribe/components/HtmlBody";
import { PageHero } from "@/tribe/components/PageHero";

export const metadata: Metadata = {
  title: newsroom.seoTitle,
  description: newsroom.description,
};

export default function NewsroomPage() {
  return (
    <main className="w-full">
      <PageHero
        eyebrow="Newsroom"
        title="Coverage and conversations from across the industry."
        description="For press and media inquiries, contact press@tribe.ai"
      />
      <HtmlBody html={newsroom.bodyHtml} />
    </main>
  );
}
