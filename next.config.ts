import type { NextConfig } from "next";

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
  async redirects() {
    return [
      { source: "/pt", destination: "/", permanent: true },
      { source: "/pt/book", destination: "/contact", permanent: false },
      { source: "/book", destination: "/contact", permanent: false },
      { source: "/agendar-reuniao", destination: "/contact", permanent: false },
    ];
  },
};

export default nextConfig;
