import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { TribeHtml } from "@/tribe/components/TribeHtml";
import { readSnapshot } from "@/tribe/load-snapshot";
import {
  entryForPath,
  pathFromSlug,
  staticSlugParams,
} from "@/tribe/manifest";

type PageProps = {
  params: Promise<{ slug?: string[] }>;
};

export async function generateStaticParams() {
  return [{}, ...staticSlugParams()];
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const path = pathFromSlug(slug);
  const entry = entryForPath(path);
  if (!entry) return {};
  return {
    title: entry.title,
    description: entry.description || undefined,
    openGraph: {
      title: entry.title,
      description: entry.description || undefined,
      type: "website",
    },
  };
}

export default async function TribeSnapshotPage({ params }: PageProps) {
  const { slug } = await params;
  const path = pathFromSlug(slug);
  const entry = entryForPath(path);
  if (!entry) notFound();

  const html = readSnapshot(entry.snapshot);
  return <TribeHtml html={html} className="w-full" />;
}