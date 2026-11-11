import { HomePage } from "@/components/home/HomePage";
import { getCopy } from "@/content/locales";
import { buildForScalePageMetadata } from "@/lib/seo/page-metadata";

const copy = getCopy("pt");

export const metadata = buildForScalePageMetadata({
  title: copy.meta.homeTitle,
  description: copy.meta.homeDescription,
  path: "/pt",
  locale: "pt",
});

export default function Page() {
  return <HomePage />;
}
