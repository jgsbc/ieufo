import type { NextConfig } from 'next';
import { basePath } from './src/lib/site-url';

const config: NextConfig = {
  output: 'export',
  trailingSlash: true,
  basePath,
  poweredByHeader: false,
  devIndicators: false,
};

export default config;
