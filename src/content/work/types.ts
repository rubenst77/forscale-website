import { IMAGES } from "@/content/work/images";

export type WorkImage = { image: keyof typeof IMAGES; alt: string; caption: string };

/** A real task shown with invented data: what goes in, what comes out. */
export type WorkExample = {
  caption: string;
  input: { label: string; lines: string[] };
  output: { label: string; rows: [string, string][] };
};

export type WorkSection = { title: string; body: string; figure?: WorkImage | WorkExample };

/** The texts of a project in one language. Links inside the texts use the English address and are translated on the page. */
export type WorkText = {
  slug: string;
  client: string;
  title: string;
  card: string;
  intro: string;
  seoTitle: string;
  seoDescription: string;
  metrics: { value: string; text: string }[];
  statement: string;
  facts: [string, string][];
  link: string | null;
  sections: WorkSection[];
};
