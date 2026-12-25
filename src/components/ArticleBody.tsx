import { Children, isValidElement, type ReactNode } from "react";
import Link from "next/link";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { getDictionary } from "@/content/locales";
import { ARTICLE_SLUGS } from "@/content/news";
import { translatePath, type Locale } from "@/lib/i18n";
import { sectionId } from "@/lib/text";

function textOf(node: ReactNode): string {
  return Children.toArray(node)
    .map((child) => (isValidElement<{ children?: ReactNode }>(child) ? textOf(child.props.children) : String(child)))
    .join("");
}

/** Markdown in the typography of the site. Links use the English address, and lead to the same page in this language. */
export function ArticleBody({ markdown, locale }: { markdown: string; locale: Locale }) {
  return (
    <ReactMarkdown
      remarkPlugins={[remarkGfm]}
      components={{
        h2: ({ children }) => <h2 id={sectionId(textOf(children))}>{children}</h2>,
        // A line with ">" is the opening sentence of a section.
        blockquote: ({ children }) => <div className="news-lead">{children}</div>,
        table: ({ children }) => (
          <div className="news-table" tabIndex={0} role="region" aria-label={getDictionary(locale).news.table}>
            <table>{children}</table>
          </div>
        ),
        a: ({ href = "", children }) => {
          if (href.startsWith("/")) return <Link href={translatePath(href, locale, ARTICLE_SLUGS)}>{children}</Link>;
          if (href.startsWith("mailto:")) return <a href={href}>{children}</a>;
          return (
            <a href={href} target="_blank" rel="noopener noreferrer">
              {children}
            </a>
          );
        },
      }}
    >
      {markdown}
    </ReactMarkdown>
  );
}
