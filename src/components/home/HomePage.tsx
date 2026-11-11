import { AiIntegration } from "@/components/home/AiIntegration";
import { Automation } from "@/components/home/Automation";
import { DataDashboards } from "@/components/home/DataDashboards";
import { FinalCta } from "@/components/home/FinalCta";
import { ProcessDemos } from "@/components/home/ProcessDemos";
import { Hero } from "@/components/home/Hero";
import { IntelligentWebsites } from "@/components/home/IntelligentWebsites";
import { OdooAI } from "@/components/home/OdooAI";
import { WhatWeBuild } from "@/components/home/WhatWeBuild";
import { XLeadProduct } from "@/components/home/XLeadProduct";
import { WorkingTogether } from "@/components/home/WorkingTogether";

export function HomePage() {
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
      <WhatWeBuild />
      <ProcessDemos />
      <AiIntegration />
      <DataDashboards />
      <Automation />
      <IntelligentWebsites />
      <OdooAI />
      <XLeadProduct />
      <WorkingTogether />
      <FinalCta />
    </>
  );
}
