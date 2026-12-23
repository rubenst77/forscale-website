"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

export function WistiaLoader() {
  const pathname = usePathname();
  useEffect(() => {
    const players = Array.from(document.querySelectorAll("wistia-player"));
    const ids = new Set<string>();
    players.forEach((player) => {
      const id = player.getAttribute("media-id");
      if (id) ids.add(id);
      (player as HTMLElement).style.opacity = "1";
    });
    ids.forEach((id) => {
      const src = `https://fast.wistia.com/embed/${id}.js`;
      if (document.querySelector(`script[src="${src}"]`)) return;
      const script = document.createElement("script");
      script.src = src;
      script.type = "module";
      script.async = true;
      document.body.appendChild(script);
    });
  }, [pathname]);
  return null;
}
