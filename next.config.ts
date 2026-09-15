import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  typedRoutes: true,
  poweredByHeader: false,

  allowedDevOrigins: ["192.168.0.12"],
};

export default nextConfig;
