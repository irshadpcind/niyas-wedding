import type { NextConfig } from "next";

const [githubOwner, githubRepository] = (process.env.GITHUB_REPOSITORY ?? "").split("/");
const isGitHubPagesBuild = process.env.GITHUB_ACTIONS === "true";
const isUserOrOrganizationSite = githubRepository?.endsWith(".github.io");
const basePath =
  isGitHubPagesBuild && githubRepository && !isUserOrOrganizationSite
    ? `/${githubRepository}`
    : "";
const githubPagesUrl =
  isGitHubPagesBuild && githubOwner && githubRepository
    ? `https://${githubOwner}.github.io${basePath}`
    : undefined;

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  basePath,
  images: {
    unoptimized: true,
  },
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
    ...(githubPagesUrl ? { NEXT_PUBLIC_SITE_URL: githubPagesUrl } : {}),
  },
  poweredByHeader: false,
};

export default nextConfig;
