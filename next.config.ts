import type { NextConfig } from 'next';

const config: NextConfig = {
  reactStrictMode: true,
  // The build script runs tsc --noEmit first; avoid a duplicate Next.js CLI typecheck.
  typescript: { ignoreBuildErrors: true },
  images: { formats: ['image/avif','image/webp'] }
};

export default config;
