import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Pin the workspace root: the project lives in a folder next to other
  // unrelated repositories, so Next must not infer a parent directory.
  turbopack: {
    root: import.meta.dirname,
  },
};

export default nextConfig;
