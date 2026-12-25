import type { FaqItem } from "./types";

const FAQ_HEADING = /^##\s+FAQ\s*$/im;

/**
 * Splits article markdown into body (before FAQ) and FAQ items (H3 questions).
 */
export function parseFaqFromMarkdown(markdown: string): {
  bodyMarkdown: string;
  faq: FaqItem[];
} {
  const match = markdown.match(FAQ_HEADING);
  if (!match || match.index === undefined) {
    return { bodyMarkdown: markdown.trim(), faq: [] };
  }

  const bodyMarkdown = markdown.slice(0, match.index).trim();
  // The rule closes the FAQ. What follows is the author note and the call to action.
  const faqSection = markdown.slice(match.index + match[0].length).split(/^---\s*$/m)[0];

  const faq: FaqItem[] = [];
  const blocks = faqSection.split(/^###\s+/m).filter(Boolean);

  for (const block of blocks) {
    const nl = block.indexOf("\n");
    if (nl === -1) continue;
    const question = block.slice(0, nl).trim();
    let answer = block.slice(nl + 1).trim();
    // Stop at next H2 (author, CTA) or horizontal rule
    const stop = answer.search(/^##\s+/m);
    if (stop !== -1) answer = answer.slice(0, stop).trim();
    const hr = answer.indexOf("\n---");
    if (hr !== -1) answer = answer.slice(0, hr).trim();
    if (question && answer) faq.push({ question, answer });
  }

  return { bodyMarkdown, faq };
}

export function extractNeedsSourceFlags(text: string): string[] {
  const re = /\[NEEDS SOURCE:([^\]]+)\]/gi;
  const flags: string[] = [];
  let m: RegExpExecArray | null;
  while ((m = re.exec(text)) !== null) {
    flags.push(m[1].trim());
  }
  return [...new Set(flags)];
}
