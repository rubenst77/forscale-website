import type { Metadata } from "next";
import { SITE_INDEXABLE, SITE_URL } from "@/lib/constants";

export const baseMetadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  robots: SITE_INDEXABLE
    ? { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } }
    : { index: false, follow: false },
};
