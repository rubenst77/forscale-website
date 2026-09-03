import { AiIntegration } from "@/components/home/AiIntegration";
import { Automation } from "@/components/home/Automation";
import { DataDashboards } from "@/components/home/DataDashboards";
import { FinalCta } from "@/components/home/FinalCta";
import { Hero } from "@/components/home/Hero";
import { IntelligentWebsites } from "@/components/home/IntelligentWebsites";
import { OdooAI } from "@/components/home/OdooAI";
import { WhatWeBuild } from "@/components/home/WhatWeBuild";
import { XLeadProduct } from "@/components/home/XLeadProduct";
import { buildForScalePageMetadata } from "@/lib/seo/page-metadata";

export const metadata = buildForScalePageMetadata({
  title: "ForScale | AI that works inside your business",
  description:
    "ForScale builds intelligent systems that connect your data, automate work and create better digital experiences for your customers and teams.",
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
      <WhatWeBuild />
      <AiIntegration />
      <DataDashboards />
      <Automation />
      <IntelligentWebsites />
      <OdooAI />
      <XLeadProduct />
      <FinalCta />
    </>
  );
}
