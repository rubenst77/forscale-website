import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "ForScale",
    short_name: "ForScale",
    description:
      "AI systems for SMEs: Odoo integration, workflow automation, data dashboards and intelligent websites.",
    start_url: "/",
    display: "standalone",
    background_color: "#f8f8f5",
    theme_color: "#151615",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
