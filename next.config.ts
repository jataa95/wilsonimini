import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Always bypass the Vercel Image Optimization API: every next/image is served as-is.
    // Images are pre-sized in src/assets (max 1600×2000), so keep them small at the source.
    unoptimized: true,
  },
};

export default nextConfig;
