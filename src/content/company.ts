import { CONTACT_EMAIL } from "@/config/booking";
import { FORSCALE_SITE_URL, XLEAD_SITE_URL } from "@/lib/seo/constants";

export const company = {
  name: "ForScale",
  legalName: "ForScale Technologies, LDA",
  country: "Portugal",
  email: CONTACT_EMAIL,
  siteUrl: FORSCALE_SITE_URL,
  tagline: "Soluções digitais para empresas em Portugal",
  description:
    "Websites, automações, dashboards e aplicações à medida para facilitar o trabalho da sua equipa.",
} as const;

export const product = {
  name: "XLead by ForScale",
  shortName: "XLead",
  url: XLEAD_SITE_URL,
  description: "Intelligent lead generation and prospecting, built by ForScale.",
} as const;
