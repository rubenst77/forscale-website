export type CaseStudy = {
  slug: string;
  title: string;
  problem: string;
  solution: string;
  system: string;
  outcome: string;
};

/** Real case studies only. Never invent clients, logos, or metrics. */
export const caseStudies: CaseStudy[] = [];

export function hasCaseStudies(): boolean {
  return caseStudies.length > 0;
}
