import { XLEAD_LOGO_URL, XLEAD_SITE_URL } from "@/lib/seo/constants";
import type { BlogAuthor, BlogRegistryArticle, FaqItem } from "./types";

export function buildArticleJsonLd(params: {
  registry: BlogRegistryArticle;
  seoTitle: string;
  metaDescription: string;
  author: BlogAuthor;
  site: string;
  faq: FaqItem[];
  image?: string;
}): object {
  const { registry, seoTitle, metaDescription, author, site, faq, image } = params;
  const base = site.replace(/\/$/, "") || XLEAD_SITE_URL;
  const url = `${base}/blog/${registry.slug}`;
  const authorId = `${base}#author-${author.name.replace(/\s+/g, "-").toLowerCase()}`;
  const orgId = `${XLEAD_SITE_URL}/#organization`;

  const graph: object[] = [
    {
      "@type": "Organization",
      "@id": orgId,
      name: "XLEAD by ForScale",
      url: XLEAD_SITE_URL,
      logo: XLEAD_LOGO_URL,
    },
    {
      "@type": "Person",
      "@id": authorId,
      name: author.name,
      jobTitle: author.role,
      description: author.bio,
      knowsAbout: ["B2B lead generation", "Computer Science", "Sales technology"],
      worksFor: { "@id": orgId },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${url}#breadcrumb`,
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: XLEAD_SITE_URL,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Blog",
          item: `${XLEAD_SITE_URL}/blog`,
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
      publisher: { "@id": orgId },
      datePublished: registry.datePublished,
      dateModified: registry.dateModified,
      mainEntityOfPage: { "@type": "WebPage", "@id": url },
      inLanguage: "en",
      keywords: registry.targetKeyword,
      ...(image ? { image } : {}),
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
