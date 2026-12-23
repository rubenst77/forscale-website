export function HtmlBody({ html }: { html: string }) {
  return (
    <div
      className="tribe-prose container mx-auto px-5 pb-28 lg:px-10"
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
