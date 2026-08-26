import type { NextConfig } from "next";
import { wordpressImagePattern, wordpressOrigin } from "./lib/wordpress";

const wordpress = wordpressOrigin();

const nextConfig: NextConfig = {
  images: {
    remotePatterns: wordpressImagePattern(),
  },
  async rewrites() {
    if (!wordpress) return [];

    return [
      {
        source: "/wp-content/:path*",
        destination: `${wordpress}/wp-content/:path*`,
      },
    ];
  },
};

export default nextConfig;
