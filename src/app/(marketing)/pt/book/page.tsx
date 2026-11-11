import { BookView } from "@/components/book/BookView";
import { getCopy } from "@/content/locales";
import { buildForScalePageMetadata } from "@/lib/seo/page-metadata";

const copy = getCopy("pt");

export const metadata = buildForScalePageMetadata({
  title: copy.meta.bookTitle,
  description: copy.meta.bookDescription,
  path: "/pt/book",
  locale: "pt",
});

export default function BookPage() {
  return <BookView copy={copy} />;
}
