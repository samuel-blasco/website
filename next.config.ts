import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  outputFileTracingIncludes: { "/*": ["./src/content/entries/*.json"] },
};

export default nextConfig;
