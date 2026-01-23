import type { NextConfig } from "next";

// Only apply basePath in GitHub Actions, not local builds
const isGitHubActions = process.env.GITHUB_ACTIONS === "true";

const nextConfig: NextConfig = {
  output: "export",
  basePath: isGitHubActions ? "/portfolio" : "",
  assetPrefix: isGitHubActions ? "/portfolio/" : "",
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
