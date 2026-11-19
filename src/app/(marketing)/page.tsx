import { HomeView } from "@/components/pt/HomeView";
import { homeMeta } from "@/content/pt/site";
import { buildPtMetadata } from "@/lib/seo/pt";

export const metadata = buildPtMetadata({
  title: homeMeta.title,
  description: homeMeta.description,
  path: "/",
  image: "/hero-abstract.png",
});

export default function Page() {
  return <HomeView />;
}
