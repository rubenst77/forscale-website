import type { NextConfig } from "next";
import { PAGES } from "./src/lib/i18n";

/** xlead.app/blog is served from this project, so its redirects need the full address on the live site. */
const LIVE = process.env.VERCEL_ENV === "production" ? "https://forscale.ai" : "";
const NEWS = `${LIVE}${PAGES.news.en}`;

/** Addresses of the previous website, still in Google and in old emails. */
const OLD_ADDRESSES: [string, string][] = [
  ["/solucoes/:path*", PAGES.home.pt],
  ["/exemplos", PAGES.work.pt],
  ["/portfolio", PAGES.work.pt],
  ["/portfolio/:slug", PAGES.work.pt],
  ["/quem-somos", PAGES.about.pt],
  ["/artigos", PAGES.news.pt],
  ["/artigos/:slug", PAGES.news.pt],
  ["/politica-de-privacidade", PAGES.privacy.pt],
  ["/politica-de-cookies", PAGES.privacy.pt],
  ["/pt/book", PAGES.contact.pt],
  ["/pt/blog", PAGES.news.pt],
  ["/agendar-reuniao", PAGES.contact.pt],
  ["/book", PAGES.contact.pt],
  ["/en", PAGES.home.en],
  ["/en/book", PAGES.contact.en],
  ["/en/:path*", PAGES.home.en],
];

const nextConfig: NextConfig = {
  allowedDevOrigins: ["127.0.0.1", "localhost"],
  experimental: { globalNotFound: true },
  poweredByHeader: false,
  async headers() {
    const cache = (value: string) => [{ key: "Cache-Control", value }];
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
      // Without this, the browser asks the server about every font and image on each visit.
      { source: "/fonts/:file*", headers: cache("public, max-age=31536000, immutable") },
      { source: "/:folder(brand|news|work|og)/:file*", headers: cache("public, max-age=86400, stale-while-revalidate=604800") },
    ];
  },
  async redirects() {
    return [
      { source: "/blog", destination: NEWS, permanent: true },
      { source: "/blog/cluster/:id", destination: NEWS, permanent: true },
      { source: "/blog/:slug", destination: `${NEWS}/:slug`, permanent: true },
      ...OLD_ADDRESSES.map(([source, destination]) => ({ source, destination, permanent: true })),
    ];
  },
};

export default nextConfig;
