import { CONTACT_EMAIL } from "@/config/booking";
import { FORSCALE_SITE_URL, XLEAD_SITE_URL } from "@/lib/seo/constants";

export const company = {
  name: "ForScale",
  legalName: "ForScale Technologies, LDA",
  country: "Portugal",
  email: CONTACT_EMAIL,
  siteUrl: FORSCALE_SITE_URL,
  tagline: "AI systems for SMEs",
  description:
    "We integrate AI into Odoo, business workflows and intelligent websites for SMEs. Practical systems, not generic consulting.",
} as const;

export const product = {
  name: "XLead by ForScale",
  shortName: "XLead",
  url: XLEAD_SITE_URL,
  description: "Intelligent lead generation and prospecting, built by ForScale.",
} as const;
