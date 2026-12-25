import { routeMetadata, RouteView } from "@/views/routes";

export const metadata = routeMetadata({ page: "home" }, "en");

export default function Page() {
  return <RouteView route={{ page: "home" }} locale="en" />;
}
