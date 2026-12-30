import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async rewrites() {
    return {
      beforeFiles: [
        {
          source: "/",
          destination: "/fiado-x.html",
        },
      ],
    };
  },
};

export default nextConfig;
