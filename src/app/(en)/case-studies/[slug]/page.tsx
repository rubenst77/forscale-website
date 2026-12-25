import { PROJECT_SLUGS } from "@/content/work";
import { routeMetadata, RouteView } from "@/views/routes";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return PROJECT_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  return routeMetadata({ page: "project", slug: (await params).slug }, "en");
}

export default async function Page({ params }: Props) {
  return <RouteView route={{ page: "project", slug: (await params).slug }} locale="en" />;
}
