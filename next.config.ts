import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* for cloudinary */
  // ship the screenshot folders with the server function
  outputFileTracingIncludes: { "/projects/[id]": ["./public/projects/**/*"] },
  images: {
    // remotePatterns: [{ protocol: 'https', hostname: 'res.cloudinary.com' }],
    remotePatterns: [
      { protocol: "https", hostname: "raw.githubusercontent.com" },
    ],
  },
};

export default nextConfig;
