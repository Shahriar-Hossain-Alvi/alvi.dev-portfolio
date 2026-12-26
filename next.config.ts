import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* for cloudinary */
  images: {
    // remotePatterns: [{ protocol: 'https', hostname: 'res.cloudinary.com' }],
    remotePatterns: [
      { protocol: "https", hostname: "raw.githubusercontent.com" },
    ],
  },
};

export default nextConfig;
