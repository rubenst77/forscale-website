import type { Metadata } from "next";
import newsroom from "@/tribe/content/newsroom.json";
import { HtmlBody } from "@/tribe/components/HtmlBody";

export const metadata: Metadata = {
  title: newsroom.seoTitle,
  description: newsroom.description,
};

export default function NewsroomPage() {
  return (
    <main className="w-full">
      <HtmlBody html={newsroom.bodyHtml} />
    </main>
  );
}
