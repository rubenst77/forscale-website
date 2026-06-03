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
  const url = `${site.replace(/\/$/, "")}/blog/${registry.slug}`;
  const authorId = `${site}#author-${author.name.replace(/\s+/g, "-").toLowerCase()}`;

  const graph: object[] = [
    {
      "@type": "Organization",
      "@id": `${site}#organization`,
      name: "XLEAD by ForScale",
      url: site,
      logo: `${site}/favicon.ico`,
    },
    {
      "@type": "Person",
      "@id": authorId,
      name: author.name,
      jobTitle: author.role,
      description: author.bio,
      knowsAbout: ["B2B lead generation", "Computer Science", "Sales technology"],
      worksFor: { "@id": `${site}#organization` },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${url}#breadcrumb`,
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: site,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Blog",
          item: `${site}/blog`,
        },
        {
          "@type": "ListItem",
          position: 3,
          name: registry.title,
          item: url,
        },
      ],
    },
    {
      "@type": "BlogPosting",
      "@id": `${url}#article`,
      headline: registry.title || seoTitle,
      description: metaDescription,
      url,
      author: { "@id": authorId },
      publisher: { "@id": `${site}#organization` },
      datePublished: registry.datePublished,
      dateModified: registry.dateModified,
      mainEntityOfPage: { "@type": "WebPage", "@id": url },
      inLanguage: "en",
      keywords: registry.targetKeyword,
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
