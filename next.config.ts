import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  images: { 
      domains: ['deisishop.pw.deisi.ulusofona.pt'], 
  }, 
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: false,
  partialPrefetching: false,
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
