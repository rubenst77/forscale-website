import { routeMetadata, RouteView } from "@/views/routes";

export const metadata = routeMetadata({ page: "contact" }, "en");

export default function Page() {
  return <RouteView route={{ page: "contact" }} locale="en" />;
}
