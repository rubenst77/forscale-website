import type { ReactNode } from "react";
import { baseMetadata } from "@/lib/base-metadata";
import { SiteShell } from "@/views/SiteShell";
import "../globals.css";

export const metadata = baseMetadata;

export default function EnglishLayout({ children }: { children: ReactNode }) {
  return <SiteShell locale="en">{children}</SiteShell>;
}
