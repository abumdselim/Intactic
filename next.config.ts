import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static export — the site has no server features; Cloudflare Pages serves out/
  output: "export",
  devIndicators: false,
  images: { unoptimized: true },
  typescript: {
    ignoreBuildErrors: true,
  },
  reactStrictMode: false,
};

export default nextConfig;
