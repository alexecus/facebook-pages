import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  reactStrictMode: true,
  output: "export",
  trailingSlash: true,
  basePath: "/facebook-pages",
  assetPrefix: "/facebook-pages",
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
