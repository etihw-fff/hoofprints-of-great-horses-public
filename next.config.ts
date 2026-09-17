import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  basePath: "/hoofprints-of-great-horses",

  images: {
    unoptimized: true,
  },

  typedRoutes: true,
  poweredByHeader: false,

  allowedDevOrigins: ["192.168.0.12"],
};

export default nextConfig;
