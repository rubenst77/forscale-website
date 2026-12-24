import type { NextConfig } from "next";

// xlead.app/blog is served from forscale.ai/blog, so the live redirect needs the full address.
const NEWS = process.env.VERCEL_ENV === "production" ? "https://forscale.ai/articles" : "/articles";

const nextConfig: NextConfig = {
  // Preview and local show the full template. Production only shows ForScale content.
  env: { NEXT_PUBLIC_DRAFT: process.env.VERCEL_ENV === "production" ? "0" : "1" },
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
