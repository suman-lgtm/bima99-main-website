import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export", // enables static HTML export
  assetPrefix: "./",
  images: {
    unoptimized: true, // disables image optimization
  },
};

export default nextConfig;
