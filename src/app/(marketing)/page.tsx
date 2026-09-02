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
  title: "ForScale | AI that helps your business move faster",
  description:
    "ForScale builds intelligent systems, smart websites and AI-driven automations that help businesses work better, convert more leads and connect their operations.",
  path: "/",
});

export default function HomePage() {
  return (
    <>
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
