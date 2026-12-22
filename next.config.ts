import type { NextConfig } from "next";

const repo = "french-study";
const pages = process.env.GITHUB_PAGES === "true";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  basePath: pages ? `/${repo}` : "",
  assetPrefix: pages ? `/${repo}` : undefined,
};

export default nextConfig;
