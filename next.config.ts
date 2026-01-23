import type { NextConfig } from "next";

// Only apply basePath in GitHub Actions, not local builds
const isGitHubActions = process.env.GITHUB_ACTIONS === "true";
const repoName = process.env.GITHUB_REPOSITORY?.split("/")[1] || "portfolio";

const nextConfig: NextConfig = {
  output: "export",
  basePath: isGitHubActions ? `/${repoName}` : "",
  assetPrefix: isGitHubActions ? `/${repoName}/` : "",
  images: {
    unoptimized: true,
  },
};

console.log("Build config:", { isGitHubActions, repoName, basePath: isGitHubActions ? `/${repoName}` : "" });

export default nextConfig;
