import { NextConfig } from "next";

const nextConfig: NextConfig = {
  webpack: (config) => {
    // Add raw-loader for .liquid files
    config.module.rules.push({
      test: /\.liquid$/i,
      use: "raw-loader",
    });

    return config;
  },
  // other Next.js config options...
};

export default nextConfig;
