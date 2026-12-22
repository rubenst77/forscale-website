import { HomeView } from "@/components/pt/HomeView";
import { homeMeta } from "@/content/pt/site";
import { buildPtMetadata } from "@/lib/seo/pt";

export const metadata = buildPtMetadata({
  title: homeMeta.title,
  description: homeMeta.description,
  path: "/",
  image: "/home/og-home.jpg",
});

export default function Page() {
  return <HomeView />;
}
