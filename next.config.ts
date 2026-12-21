import type { NextConfig } from "next";
import { PHASE_DEVELOPMENT_SERVER } from "next/constants";
import { initOpenNextCloudflareForDev } from "@opennextjs/cloudflare";

import { publicAssetPath } from "./scripts/asset-path";
import assets from "./scripts/assets.json";

const nextConfig: NextConfig = {
  async rewrites() {
    // Preserve published URLs and image paths stored in D1.
    return Object.entries(assets).flatMap(([legacy, file]) => {
      const encoded = "/" + legacy.split("/").map(encodeURIComponent).join("/");
      const literal = encoded.replaceAll("%2C", ",").replace(/[()]/g, "\\$&");
      const escaped = encoded.replaceAll("(", "%28").replaceAll(")", "%29");
      const original = publicAssetPath(file);
      const preserveFormat = legacy === "favicon.png" || /^IMAGES OF ME\/Rivkala-creditMarianaPires-[2-5]\.jpg$/.test(legacy);
      const destination = preserveFormat ? original : original.replace(/\.(png|jpe?g)$/, ".webp");
      return [...new Set([literal, escaped])].map(source => ({ source, destination }));
    });
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "i.ytimg.com",
        pathname: "/vi/**",
      },
    ],
  },
};

export default function config(phase: string) {
  if (phase === PHASE_DEVELOPMENT_SERVER) {
    initOpenNextCloudflareForDev();
  }

  return nextConfig;
}
