import type { NextConfig } from "next";

// xlead.app/blog is served from forscale.ai/blog, so the live redirect needs the full address.
const NEWS = process.env.VERCEL_ENV === "production" ? "https://forscale.ai/articles" : "/articles";

const nextConfig: NextConfig = {
  allowedDevOrigins: ["127.0.0.1", "localhost"],
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        pathname: "/**",
      },
    ],
  },
  async headers() {
    const cache = (value: string) => [{ key: "Cache-Control", value }];
    return [
      // Without this, the browser asks the server about every font and stylesheet on each visit.
      { source: "/fonts/:file*", headers: cache("public, max-age=31536000, immutable") },
      { source: "/:folder(tribe|brand|news|work)/:file*", headers: cache("public, max-age=86400, stale-while-revalidate=604800") },
    ];
  },
  async redirects() {
    return [
      { source: "/blog", destination: NEWS, permanent: true },
      { source: "/blog/:slug", destination: `${NEWS}/:slug`, permanent: true },
      { source: "/pt/book", destination: "/contact", permanent: false },
      { source: "/book", destination: "/contact", permanent: false },
      { source: "/agendar-reuniao", destination: "/contact", permanent: false },
    ];
  },
};

export default nextConfig;
