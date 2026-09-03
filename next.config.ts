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
      {
        source: "/",
        has: [{ type: "host", value: "www.forscale.ai" }],
        destination: "https://forscale.ai/",
        permanent: true,
      },
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.forscale.ai" }],
        destination: "https://forscale.ai/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
