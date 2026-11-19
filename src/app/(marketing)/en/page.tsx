import { HomePage } from "@/components/home/HomePage";
import { getCopy } from "@/content/locales";
import { buildForScalePageMetadata } from "@/lib/seo/page-metadata";

const copy = getCopy("en");

export const metadata = buildForScalePageMetadata({
  title: copy.meta.homeTitle,
  description: copy.meta.homeDescription,
  path: "/en",
  locale: "en",
});

export default function Page() {
  return <HomePage />;
}
