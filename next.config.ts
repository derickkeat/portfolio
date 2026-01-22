import type { NextConfig } from "next";

const isProd = process.env.NODE_ENV === "production";
const customDomain = process.env.CUSTOM_DOMAIN; // Set this to skip basePath
const repoName = process.env.REPO_NAME || "portfolio";

const nextConfig: NextConfig = {
  output: "export",
  basePath: isProd && !customDomain ? `/${repoName}` : "",
  assetPrefix: isProd && !customDomain ? `/${repoName}/` : "",
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
