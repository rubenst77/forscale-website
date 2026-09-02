import { ClosingCta } from "@/components/home/ClosingCta";
import { Hero } from "@/components/home/Hero";
import { HowWeWork } from "@/components/home/HowWeWork";
import { IntelligentWebsites } from "@/components/home/IntelligentWebsites";
import { OdooAI } from "@/components/home/OdooAI";
import { SolutionsChapters } from "@/components/home/SolutionsChapters";
import { TrustStrip } from "@/components/home/TrustStrip";
import { WorkPreview } from "@/components/home/WorkPreview";
import { WorkflowExplorer } from "@/components/home/WorkflowExplorer";
import { XLeadProduct } from "@/components/home/XLeadProduct";
import { buildForScalePageMetadata } from "@/lib/seo/page-metadata";

export const metadata = buildForScalePageMetadata({
  title: "ForScale | Implement AI in your business",
  description:
    "ForScale implements intelligent systems, smart websites and AI-driven automations that help businesses work better, convert more leads and connect their operations.",
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <link
        rel="preload"
        as="image"
        href="/hero-abstract@2x.png"
        imageSrcSet="/hero-abstract.png 1717w, /hero-abstract@2x.png 3434w"
        imageSizes="100vw"
        fetchPriority="high"
      />
      <Hero />
      <TrustStrip />
      <SolutionsChapters />
      <WorkflowExplorer />
      <OdooAI />
      <IntelligentWebsites />
      <XLeadProduct />
      <HowWeWork />
      <WorkPreview />
      <ClosingCta />
    </>
  );
}
