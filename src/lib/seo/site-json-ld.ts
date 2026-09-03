import { CONTACT_EMAIL } from "@/config/booking";
import {
  FORSCALE_LOGO_URL,
  FORSCALE_SAME_AS,
  FORSCALE_SITE_URL,
  XLEAD_SITE_URL,
} from "./constants";

const SERVICES = [
  {
    name: "AI Integration",
    url: `${FORSCALE_SITE_URL}/#ai`,
    description: "AI connected to the software, data and workflows a company already uses.",
  },
  {
    name: "Data & Dashboards",
    url: `${FORSCALE_SITE_URL}/#data`,
    description: "Structured business data, consolidation and live dashboards.",
  },
  {
    name: "Automation",
    url: `${FORSCALE_SITE_URL}/#automation`,
    description: "Connected systems that run repetitive work automatically.",
  },
  {
    name: "Intelligent Websites",
    url: `${FORSCALE_SITE_URL}/#websites`,
    description: "Websites that qualify visitors and connect to business systems.",
  },
  {
    name: "Odoo + AI",
    url: `${FORSCALE_SITE_URL}/#odoo`,
    description: "AI integrated into Odoo for asking questions, analysing data and taking action.",
  },
] as const;

export function buildSiteJsonLd(): object {
  const orgId = `${FORSCALE_SITE_URL}/#organization`;
  const websiteId = `${FORSCALE_SITE_URL}/#website`;
  const productId = `${XLEAD_SITE_URL}/#product`;

  const organization: Record<string, unknown> = {
    "@type": ["Organization", "ProfessionalService"],
    "@id": orgId,
    name: "ForScale",
    legalName: "ForScale Technologies, LDA",
    url: FORSCALE_SITE_URL,
    email: CONTACT_EMAIL,
    logo: {
      "@type": "ImageObject",
      url: FORSCALE_LOGO_URL,
    },
    image: FORSCALE_LOGO_URL,
    description:
      "ForScale builds AI systems for SMEs: Odoo integration, workflow automation, data dashboards and intelligent websites.",
    foundingLocation: {
      "@type": "Place",
      address: {
        "@type": "PostalAddress",
        addressCountry: "PT",
      },
    },
    address: {
      "@type": "PostalAddress",
      addressCountry: "PT",
    },
    areaServed: ["PT", "EU"],
    knowsAbout: [
      "Odoo",
      "AI integration",
      "Business automation",
      "Data dashboards",
      "Intelligent websites",
      "B2B lead generation",
    ],
    contactPoint: {
      "@type": "ContactPoint",
      email: CONTACT_EMAIL,
      contactType: "sales",
      availableLanguage: ["en", "pt"],
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "ForScale services",
      itemListElement: SERVICES.map((service) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: service.name,
          description: service.description,
          url: service.url,
          provider: { "@id": orgId },
        },
      })),
    },
  };

  if (FORSCALE_SAME_AS.length > 0) {
    organization.sameAs = FORSCALE_SAME_AS;
  }

  return {
    "@context": "https://schema.org",
    "@graph": [
      organization,
      {
        "@type": "WebSite",
        "@id": websiteId,
        name: "ForScale",
        url: FORSCALE_SITE_URL,
        inLanguage: "en",
        publisher: { "@id": orgId },
      },
      {
        "@type": "SoftwareApplication",
        "@id": productId,
        name: "XLEAD",
        alternateName: ["XLead by ForScale", "XLEAD by ForScale"],
        url: XLEAD_SITE_URL,
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web",
        provider: { "@id": orgId },
        description:
          "B2B prospecting platform from ForScale: find companies, identify decision-makers and build sales pipelines.",
      },
    ],
  };
}
