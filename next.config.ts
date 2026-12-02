import type { NextConfig } from 'next';

const config: NextConfig = {
  images: { formats: ['image/webp', 'image/avif'] },
  poweredByHeader: false,
};

export default config;
