/** true in previews and locally, false in production. */
export const DRAFT = process.env.NEXT_PUBLIC_DRAFT === "1";

export const VISIBILITY = {
  newsroom: DRAFT,
  press: DRAFT,
  careers: DRAFT,
  caseStudies: DRAFT,
  tribeArticles: DRAFT,
  aboutHistory: DRAFT,
  legalPages: DRAFT,
  social: DRAFT,
};
