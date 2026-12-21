import type { NextConfig } from "next";

const config: NextConfig = {
  devIndicators: false,
  experimental: { cpus: 2 },
  poweredByHeader: false,
  outputFileTracingIncludes: { "/blogs/**": ["./src/content/posts/**/*.mdx"] },
};
export default config;
