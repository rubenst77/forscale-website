import { routeMetadata, RouteView } from "@/views/routes";

export const metadata = routeMetadata({ page: "terms" }, "en");

export default function Page() {
  return <RouteView route={{ page: "terms" }} locale="en" />;
}
