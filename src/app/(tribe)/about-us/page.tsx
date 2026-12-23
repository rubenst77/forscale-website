import type { Metadata } from "next";
import about from "@/tribe/content/about-us.json";
import { AboutCanvas } from "@/tribe/components/AboutCanvas";
import { HtmlBody } from "@/tribe/components/HtmlBody";

export const metadata: Metadata = {
  title: about.seoTitle,
  description: about.description,
};

export default function AboutPage() {
  return (
    <main className="relative w-full">
      <div className="pointer-events-none absolute inset-x-0 top-0 hidden h-[185vh] lg:block">
        <AboutCanvas />
      </div>
      <div className="relative z-10">
        <HtmlBody html={about.bodyHtml} />
      </div>
    </main>
  );
}
