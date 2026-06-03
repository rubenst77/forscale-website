/** Remove duplicate title, meta, and TOC from markdown shown in the article body. */
export function stripArticleDisplayPreamble(markdown: string): string {
  let s = markdown.replace(/^#\s+.+?\r?\n+/, "");
  s = s.replace(/^\*\*TL;DR:\*\*[^\n]*(?:\r?\n(?!\r?\n|##)[^\n]*)*\r?\n+/m, "");
  s = s.replace(/^\*\*Published:\*\*.*\r?\n+/m, "");
  s = s.replace(/^\*\*Author:\*\*.*\r?\n+/m, "");
  s = s.replace(/^## Table of contents\r?\n+([\s\S]*?)(?=\r?\n## )/, "");
  return s.trim();
}

export function formatBlogDate(iso: string): string {
  const d = new Date(`${iso}T12:00:00`);
  return d.toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

export function estimateReadingMinutes(markdown: string): number {
  const words = markdown.split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 220));
}
