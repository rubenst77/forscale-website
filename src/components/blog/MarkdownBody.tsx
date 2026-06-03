import Link from "next/link";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

type Props = {
  content: string;
  className?: string;
};

export function MarkdownBody({ content, className }: Props) {
  return (
    <div className={className}>
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          h1: ({ children }) => <h1 className="blog-h1">{children}</h1>,
          h2: ({ children }) => <h2 className="blog-h2">{children}</h2>,
          h3: ({ children }) => <h3 className="blog-h3">{children}</h3>,
          p: ({ children }) => <p className="blog-p">{children}</p>,
          ul: ({ children }) => <ul className="blog-ul">{children}</ul>,
          ol: ({ children }) => <ol className="blog-ol">{children}</ol>,
          li: ({ children }) => <li className="blog-li">{children}</li>,
          table: ({ children }) => (
            <div className="blog-table-wrap">
              <table className="blog-table">{children}</table>
            </div>
          ),
          a: ({ href, children }) => {
            const h = href ?? "";
            if (h.startsWith("/blog/") || h.startsWith("/")) {
              return (
                <Link href={h} className="blog-link">
                  {children}
                </Link>
              );
            }
            return (
              <a href={h} className="blog-link" rel="noopener noreferrer" target="_blank">
                {children}
              </a>
            );
          },
          strong: ({ children }) => <strong>{children}</strong>,
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}
