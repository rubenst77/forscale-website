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
      "ForScale integrates AI into Odoo, business workflows and intelligent websites for SMEs.",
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
        provider: { "@id": orgId },
      },
    ],
  };
}
