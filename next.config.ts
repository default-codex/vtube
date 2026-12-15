import type { NextConfig } from "next";

const repoName = "vtube";

const nextConfig: NextConfig = {
  output: "export",

  // GitHub Pages repository deployment
  basePath: process.env.NODE_ENV === "production" ? `/${repoName}` : "",

  // Required for GitHub Pages
  images: {
    unoptimized: true,
  },

  // Generate /about/index.html instead of /about.html
  trailingSlash: true,

  // Keep React Compiler
  reactCompiler: true,
};

export default nextConfig;
