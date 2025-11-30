import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    serverActions: {
      bodySizeLimit: "10mb", // เพิ่มขนาด limit
    },
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "wtbidqnluagfjtxupevs.supabase.co",
        pathname: "/storage/v1/object/public/**",
      },
    ],
  },
  devIndicators: false,
};

export default nextConfig;
