import type { Locale } from "@/lib/i18n";
import { routeMetadata, RouteView } from "@/views/routes";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props) {
  return routeMetadata({ page: "home" }, (await params).lang as Locale);
}

export default async function Page({ params }: Props) {
  return <RouteView route={{ page: "home" }} locale={(await params).lang as Locale} />;
}
