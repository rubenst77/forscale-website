export type CasePillar = "comercial" | "eficiencia-operacional" | "presenca-digital";

export type CaseStudy = {
  slug: string;
  title: string;
  client: string;
  pillar: CasePillar;
  image: { src: string; alt: string };
  startingPoint: string;
  delivered: string;
  change: string;
  testimonial?: { quote: string; name: string; role: string };
};

/** Authorized case studies only. An empty list hides portfolio blocks. */
export const caseStudies: CaseStudy[] = [];

export function hasCaseStudies(): boolean {
  return caseStudies.length > 0;
}

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return caseStudies.find((item) => item.slug === slug);
}
