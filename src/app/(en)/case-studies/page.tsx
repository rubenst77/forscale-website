import { routeMetadata, RouteView } from "@/views/routes";

export const metadata = routeMetadata({ page: "work" }, "en");

export default function Page() {
  return <RouteView route={{ page: "work" }} locale="en" />;
}
