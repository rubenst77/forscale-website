import { notFound } from "next/navigation";
import { TRANSLATIONS, type Locale } from "@/lib/i18n";
import { allPaths, findRoute, routeMetadata, RouteView } from "@/views/routes";

type Props = { params: Promise<{ lang: string; path: string[] }> };

export const dynamicParams = false;

/** /pt/projetos/xlead becomes { lang: "pt", path: ["projetos", "xlead"] }. */
export function generateStaticParams() {
  return TRANSLATIONS.flatMap((lang) =>
    allPaths(lang)
      .map((address) => address.split("/").slice(2))
      .filter((path) => path.length > 0)
      .map((path) => ({ lang, path })),
  );
}

async function read(params: Props["params"]) {
  const { lang, path } = await params;
  const locale = lang as Locale;
  return { locale, route: findRoute(`/${lang}/${path.join("/")}`, locale) };
}

export async function generateMetadata({ params }: Props) {
  const { locale, route } = await read(params);
  return route ? routeMetadata(route, locale) : {};
}

export default async function Page({ params }: Props) {
  const { locale, route } = await read(params);
  if (!route) notFound();
  return <RouteView route={route} locale={locale} />;
}
