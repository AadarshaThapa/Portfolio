import type { NextConfig } from "next";

const staticExport = process.env.STATIC_EXPORT === "true";
const config: NextConfig = {
  ...(staticExport && {
    output: "export",
    trailingSlash: true,
    images: { unoptimized: true },
  }),
  devIndicators: false,
  experimental: { cpus: 2 },
  poweredByHeader: false,
  outputFileTracingIncludes: { "/blogs/**": ["./src/content/posts/**/*.mdx"] },
};
export default config;
