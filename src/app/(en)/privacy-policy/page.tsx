import { routeMetadata, RouteView } from "@/views/routes";

export const metadata = routeMetadata({ page: "privacy" }, "en");

export default function Page() {
  return <RouteView route={{ page: "privacy" }} locale="en" />;
}
