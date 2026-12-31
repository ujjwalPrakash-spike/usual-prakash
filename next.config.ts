import type { NextConfig } from 'next';

const config: NextConfig = {
  reactStrictMode: true,
  // The build script runs tsc --noEmit first; avoid a duplicate Next.js CLI typecheck.
  typescript: { ignoreBuildErrors: true },
  images: { formats: ['image/avif','image/webp'] },
  async headers(){return [{source:'/admin/:path*',headers:[{key:'Cache-Control',value:'private, no-store, max-age=0'},{key:'X-Robots-Tag',value:'noindex, nofollow'},{key:'X-Frame-Options',value:'DENY'},{key:'Referrer-Policy',value:'same-origin'},{key:'X-Content-Type-Options',value:'nosniff'}]}]}
};

export default config;
