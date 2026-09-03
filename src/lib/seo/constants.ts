/** Canonical company domain for ForScale marketing pages. */
export const FORSCALE_SITE_URL = "https://forscale.ai";

/** Canonical product domain for XLEAD (blog canonicals, product links). */
export const XLEAD_SITE_URL = "https://xlead.app";

/** Official ForScale profiles only (LinkedIn, Crunchbase). Not product URLs. */
export const FORSCALE_SAME_AS: string[] = [
  // "https://www.linkedin.com/company/your-page",
];

export const FORSCALE_LOGO_URL = `${FORSCALE_SITE_URL}/icon.svg`;

export const XLEAD_LOGO_URL = `${XLEAD_SITE_URL}/icon-512.png`;

export const FORSCALE_OG_IMAGE = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: "ForScale — AI that works inside your business",
} as const;

export const DEFAULT_TITLE = "ForScale | AI that works inside your business";

export const DEFAULT_DESCRIPTION =
  "ForScale builds AI systems for SMEs: Odoo integration, workflow automation, data dashboards and intelligent websites. Practical systems, not generic consulting.";
