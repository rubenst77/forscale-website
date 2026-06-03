import type { BlogAuthor, BlogRegistryArticle, FaqItem } from "./types";

export function buildArticleJsonLd(params: {
  registry: BlogRegistryArticle;
  seoTitle: string;
  metaDescription: string;
  author: BlogAuthor;
  site: string;
  faq: FaqItem[];
}): object {
  const { registry, seoTitle, metaDescription, author, site, faq } = params;
  const url = `${site}/blog/${registry.slug}`;

  const graph: object[] = [
    {
      "@type": "Article",
      "@id": `${url}#article`,
      headline: registry.title || seoTitle,
      description: metaDescription,
      author: {
        "@type": "Person",
        name: author.name,
      },
      publisher: {
        "@type": "Organization",
        name: "ForScale",
      },
      datePublished: registry.datePublished,
      dateModified: registry.dateModified,
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": url,
      },
      inLanguage: "en",
    },
  ];

  if (faq.length > 0) {
    graph.push({
      "@type": "FAQPage",
      "@id": `${url}#faq`,
      mainEntity: faq.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: stripMarkdownForJsonLd(item.answer),
        },
      })),
    });
  }

  return {
    "@context": "https://schema.org",
    "@graph": graph,
  };
}

function stripMarkdownForJsonLd(text: string): string {
  return text
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    .replace(/\[NEEDS SOURCE:[^\]]+\]/gi, "")
    .replace(/\s+/g, " ")
    .trim();
}
