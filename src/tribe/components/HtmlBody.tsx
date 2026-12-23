export function HtmlBody({ html }: { html: string }) {
  return <div className="w-full" dangerouslySetInnerHTML={{ __html: html }} />;
}
