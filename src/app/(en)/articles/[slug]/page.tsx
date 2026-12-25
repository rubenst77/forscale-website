import { ARTICLE_SLUGS } from "@/content/news";
import { routeMetadata, RouteView } from "@/views/routes";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return Object.values(ARTICLE_SLUGS).map((slugs) => ({ slug: slugs.en }));
}

export async function generateMetadata({ params }: Props) {
  return routeMetadata({ page: "article", slug: (await params).slug }, "en");
}

export default async function Page({ params }: Props) {
  return <RouteView route={{ page: "article", slug: (await params).slug }} locale="en" />;
}
