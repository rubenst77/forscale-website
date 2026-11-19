import { ServiceView } from "@/components/pt/ServiceView";
import { getService } from "@/content/pt/site";
import { buildPtMetadata } from "@/lib/seo/pt";

const service = getService("eficiencia-operacional");

export const metadata = buildPtMetadata({
  title: service.metaTitle,
  description: service.metaDescription,
  path: service.path,
});

export default function Page() {
  return <ServiceView service={service} />;
}
