import { CONTACT_EMAIL } from "@/config/booking";
import {
  FORSCALE_LOGO_URL,
  FORSCALE_SAME_AS,
  FORSCALE_SITE_URL,
  XLEAD_SITE_URL,
} from "./constants";

export function buildSiteJsonLd(): object {
  const orgId = `${FORSCALE_SITE_URL}/#organization`;
  const websiteId = `${FORSCALE_SITE_URL}/#website`;
  const productId = `${XLEAD_SITE_URL}/#product`;

  const organization: Record<string, unknown> = {
    "@type": "Organization",
    "@id": orgId,
    name: "ForScale",
    legalName: "ForScale Technologies, LDA",
    url: FORSCALE_SITE_URL,
    email: CONTACT_EMAIL,
    logo: {
      "@type": "ImageObject",
      url: FORSCALE_LOGO_URL,
    },
    description:
      "Websites, automações, dashboards e aplicações à medida para empresas em Portugal.",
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
        inLanguage: "pt-PT",
        publisher: { "@id": orgId },
      },
      {
        "@type": "SoftwareApplication",
        "@id": productId,
        name: "XLEAD",
        alternateName: ["XLead by ForScale", "XLEAD by ForScale"],
        url: XLEAD_SITE_URL,
        applicationCategory: "BusinessApplication",
        provider: { "@id": orgId },
      },
    ],
  };
}
