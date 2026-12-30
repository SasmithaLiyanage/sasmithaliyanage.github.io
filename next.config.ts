import { existsSync } from "node:fs";
import type { NextConfig } from "next";

const effects = existsSync("effects/node_modules/@shadergradient/react") && existsSync("effects/node_modules/gsap");

const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
  devIndicators: false,
  experimental: {
    agentFeedback: true,
  },
  turbopack: {
    resolveAlias: {
      "workspace-gradient": effects ? "./effects/Gradient.jsx" : "./app/offline.ts",
      "workspace-scroll": effects ? "./effects/scroll.js" : "./app/offline.ts",
    },
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
