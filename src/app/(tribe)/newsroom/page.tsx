import type { Metadata } from "next";
import { notFound } from "next/navigation";
import newsroom from "@/tribe/content/newsroom.json";
import { VISIBILITY } from "@/tribe/content/visibility";
import { HtmlBody } from "@/tribe/components/HtmlBody";

export const metadata: Metadata = {
  title: newsroom.seoTitle,
  description: newsroom.description,
};

export default function NewsroomPage() {
  if (!VISIBILITY.newsroom) notFound();
  return (
    <main className="w-full">
      <HtmlBody html={newsroom.bodyHtml} />
    </main>
  );
}
