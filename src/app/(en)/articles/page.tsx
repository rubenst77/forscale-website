import { routeMetadata, RouteView } from "@/views/routes";

export const metadata = routeMetadata({ page: "news" }, "en");

export default function Page() {
  return <RouteView route={{ page: "news" }} locale="en" />;
}
