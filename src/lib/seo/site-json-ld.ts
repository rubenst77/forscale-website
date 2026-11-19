import { CONTACT_EMAIL } from "@/config/booking";
import { getCopy } from "@/content/locales";
import type { Locale } from "@/lib/i18n/paths";
import {
  FORSCALE_LOGO_URL,
  FORSCALE_SAME_AS,
  FORSCALE_SITE_URL,
  XLEAD_SITE_URL,
} from "./constants";

export function buildSiteJsonLd(locale: Locale = "en"): object {
  const copy = getCopy(locale);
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
      locale === "pt"
        ? "Desenvolvimento comercial, inteligência artificial aplicada às operações e presença digital para empresas."
        : copy.meta.organizationDescription,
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
        inLanguage: copy.htmlLang,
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
