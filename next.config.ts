import type { NextConfig } from "next";

const nextConfig: NextConfig = {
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
      { source: "/pt/book", destination: "/book", permanent: true },
      { source: "/agendar-reuniao", destination: "/book", permanent: true },
    ];
  },
};

export default nextConfig;
