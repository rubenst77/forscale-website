"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

export function WistiaLoader() {
  const pathname = usePathname();
  useEffect(() => {
    const players = Array.from(document.querySelectorAll("wistia-player")).filter((player) => {
      const rect = player.getBoundingClientRect();
      return rect.width > 0 && rect.height > 0;
    });
    if (players.length === 0) return;
    if (!document.querySelector('script[src="https://fast.wistia.com/player.js"]')) {
      const playerScript = document.createElement("script");
      playerScript.src = "https://fast.wistia.com/player.js";
      playerScript.async = true;
      document.body.appendChild(playerScript);
    }
    const ids = new Set<string>();
    players.forEach((player) => {
      const id = player.getAttribute("media-id");
      if (id) ids.add(id);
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
