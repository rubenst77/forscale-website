import { hasCaseStudies } from "@/content/work";

/** Homepage work band. Hidden until a real case study exists. */
export function WorkPreview() {
  if (!hasCaseStudies()) return null;
  return null;
}
