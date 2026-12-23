import { TribeClientEffects } from "@/tribe/components/TribeClientEffects";
import { TribeHtml } from "@/tribe/components/TribeHtml";
import { readChrome } from "@/tribe/load-snapshot";

type TribeChromeProps = {
  children: React.ReactNode;
};

export function TribeChrome({ children }: TribeChromeProps) {
  const announce = readChrome("announce-backdrop");
  const header = readChrome("header");
  const footer = readChrome("footer");

  return (
    <>
      <TribeClientEffects />
      {announce ? <TribeHtml as="div" html={announce} /> : null}
      {header ? <TribeHtml as="div" html={header} /> : null}
      <div className="w-full flex-1">{children}</div>
      {footer ? <TribeHtml as="div" html={footer} /> : null}
    </>
  );
}