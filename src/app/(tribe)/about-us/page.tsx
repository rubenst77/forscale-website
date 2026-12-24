import type { Metadata } from "next";
import about from "@/tribe/content/about-forscale.json";
import { AboutCanvas } from "@/tribe/components/AboutCanvas";
import { HtmlBody } from "@/tribe/components/HtmlBody";

export const metadata: Metadata = {
  title: about.seoTitle,
  description: about.description,
};

export default function AboutPage() {
  return (
    <main className="relative w-full">
      <AboutCanvas />
      <HtmlBody html={about.bodyHtml} />
    </main>
  );
}
