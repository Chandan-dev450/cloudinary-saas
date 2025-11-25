import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    // Allow large uploads (replacement for bodyParser)
    serverActions: {
      bodySizeLimit: "200mb",
    },

    proxyClientMaxBodySize: "200mb", // Valid
  },

  // Keep this if you want standalone output
  output: "standalone",
};

export default nextConfig;
