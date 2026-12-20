import type { NextConfig } from 'next';

const config: NextConfig = {
  devIndicators: false,
  poweredByHeader: false,
  outputFileTracingIncludes: { '/blogs/**': ['./src/content/posts/**/*.mdx'] },
};
export default config;