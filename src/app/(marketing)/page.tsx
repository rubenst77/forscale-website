import { AiIntegration } from "@/components/home/AiIntegration";
import { Automation } from "@/components/home/Automation";
import { DataDashboards } from "@/components/home/DataDashboards";
import { FinalCta } from "@/components/home/FinalCta";
import { Hero } from "@/components/home/Hero";
import { HomeFaq } from "@/components/home/HomeFaq";
import { IntelligentWebsites } from "@/components/home/IntelligentWebsites";
import { OdooAI } from "@/components/home/OdooAI";
import { WhatWeBuild } from "@/components/home/WhatWeBuild";
import { XLeadProduct } from "@/components/home/XLeadProduct";
import { JsonLd } from "@/components/seo/JsonLd";
import { DEFAULT_DESCRIPTION, DEFAULT_TITLE } from "@/lib/seo/constants";
import { buildWebPageJsonLd } from "@/lib/seo/page-json-ld";
import { buildForScalePageMetadata } from "@/lib/seo/page-metadata";

export const metadata = buildForScalePageMetadata({
  title: DEFAULT_TITLE,
  description: DEFAULT_DESCRIPTION,
  path: "/",
  keywords: [
    "ForScale",
    "AI for SMEs",
    "Odoo AI integration",
    "business automation",
    "intelligent websites",
    "data dashboards",
  ],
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
      <HomeFaq />
      <FinalCta />
      <JsonLd
        data={buildWebPageJsonLd({
          path: "/",
          name: DEFAULT_TITLE,
          description: DEFAULT_DESCRIPTION,
        })}
      />
    </>
  );
}
