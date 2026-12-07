import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  outputFileTracingIncludes: {
    "/opengraph-image": [
      "./node_modules/@fontsource/instrument-serif/files/instrument-serif-latin-400-normal.woff",
      "./node_modules/@fontsource/inter/files/inter-latin-500-normal.woff",
    ],
  },
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
