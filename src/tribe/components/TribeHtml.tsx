import type { ElementType } from "react";

type TribeHtmlProps = {
  html: string;
  as?: ElementType;
  className?: string;
};

export function TribeHtml({ html, as: Tag = "div", className }: TribeHtmlProps) {
  return (
    <Tag
      className={className}
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}