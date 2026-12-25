import { Children, isValidElement, type ReactNode } from "react";
import Link from "next/link";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { sectionId } from "@/tribe/content/news";

function textOf(node: ReactNode): string {
  return Children.toArray(node)
    .map((child) => (isValidElement<{ children?: ReactNode }>(child) ? textOf(child.props.children) : String(child)))
    .join("");
}

/** Article Markdown in the typography of the site. */
export function ArticleBody({ markdown }: { markdown: string }) {
  return (
    <ReactMarkdown
      remarkPlugins={[remarkGfm]}
      components={{
        h2: ({ children }) => <h2 id={sectionId(textOf(children))}>{children}</h2>,
        p: ({ children }) => {
          const parts = Children.toArray(children);
          const first = parts[0];
          // "Short answer:" opens a section, so the sentence becomes its lead.
          if (isValidElement<{ children?: ReactNode }>(first) && textOf(first.props.children) === "Short answer:") {
            return <p className="news-lead">{parts.slice(1)}</p>;
          }
          return <p>{children}</p>;
        },
        table: ({ children }) => (
          <div className="news-table" tabIndex={0} role="region" aria-label="Comparison table">
            <table>{children}</table>
          </div>
        ),
        a: ({ href = "", children }) =>
          href.startsWith("/") ? (
            <Link href={href}>{children}</Link>
          ) : (
            <a href={href} target="_blank" rel="noopener noreferrer">
              {children}
            </a>
          ),
      }}
    >
      {markdown}
    </ReactMarkdown>
  );
}
