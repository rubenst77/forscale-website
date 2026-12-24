/** true in previews and locally, false in production. */
export const DRAFT = process.env.NEXT_PUBLIC_DRAFT === "1";

/**
 * Template pages that still hold the original content.
 * "Our work" stays visible in previews until the ForScale projects replace it.
 */
export const VISIBILITY = {
  newsroom: false,
  press: false,
  careers: false,
  caseStudies: DRAFT,
};
