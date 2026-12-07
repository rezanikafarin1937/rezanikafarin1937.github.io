
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactCompiler: true,
  reactStrictMode: true,
  typescript: {
    ignoreBuildErrors: true,
  },
  output: "export",
  basePath: "/poshana",
  images: {
    unoptimized: true,
  },
  trailingSlash: true,
};

export default nextConfig;
