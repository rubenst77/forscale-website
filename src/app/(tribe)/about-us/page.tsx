import type { Metadata } from "next";
import aboutForScale from "@/tribe/content/about-forscale.json";
import aboutTemplate from "@/tribe/content/about-us.json";
import { VISIBILITY } from "@/tribe/content/visibility";
import { AboutCanvas } from "@/tribe/components/AboutCanvas";
import { HtmlBody } from "@/tribe/components/HtmlBody";

const about = VISIBILITY.aboutHistory ? aboutTemplate : aboutForScale;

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
