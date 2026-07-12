import { XLEAD_LOGO_URL, XLEAD_SAME_AS, XLEAD_SITE_URL } from "./constants";

export function buildSiteJsonLd(): object {
  const orgId = `${XLEAD_SITE_URL}/#organization`;
  const websiteId = `${XLEAD_SITE_URL}/#website`;

  const organization: Record<string, unknown> = {
    "@type": "Organization",
    "@id": orgId,
    name: "XLEAD by ForScale",
    legalName: "ForScale Technologies, LDA",
    url: XLEAD_SITE_URL,
    logo: {
      "@type": "ImageObject",
      url: XLEAD_LOGO_URL,
    },
    description:
      "B2B lead data platform with transparent public-source research, flat monthly pricing, and Excel export for outbound sales teams.",
  };

  if (XLEAD_SAME_AS.length > 0) {
    organization.sameAs = XLEAD_SAME_AS;
  }

  return {
    "@context": "https://schema.org",
    "@graph": [
      organization,
      {
        "@type": "WebSite",
        "@id": websiteId,
        name: "XLEAD",
        alternateName: ["XLEAD by ForScale", "XLEAD app", "xlead app"],
        url: XLEAD_SITE_URL,
        inLanguage: "en",
        publisher: { "@id": orgId },
      },
    ],
  };
}
