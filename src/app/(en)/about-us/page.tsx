import { routeMetadata, RouteView } from "@/views/routes";

export const metadata = routeMetadata({ page: "about" }, "en");

export default function Page() {
  return <RouteView route={{ page: "about" }} locale="en" />;
}
