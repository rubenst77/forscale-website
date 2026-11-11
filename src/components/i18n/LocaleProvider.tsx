"use client";

import { createContext, useContext, type ReactNode } from "react";
import type { SiteCopy } from "@/content/locales";

const LocaleContext = createContext<SiteCopy | null>(null);

export function LocaleProvider({
  copy,
  children,
}: {
  copy: SiteCopy;
  children: ReactNode;
}) {
  return <LocaleContext.Provider value={copy}>{children}</LocaleContext.Provider>;
}

export function useSiteCopy(): SiteCopy {
  const copy = useContext(LocaleContext);
  if (!copy) {
    throw new Error("useSiteCopy must be used inside LocaleProvider");
  }
  return copy;
}
