import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  images: { unoptimized: true },
  devIndicators: false,
  async headers() {
    if (process.env.NODE_ENV !== 'production') return [];

    return [{
      source: '/:path*',
      headers: [{
        key: 'Content-Security-Policy',
        value: [
          "default-src 'self'",
          "script-src 'self' 'unsafe-inline'",
          "style-src 'self' 'unsafe-inline'",
          "img-src 'self' data:",
          "frame-src 'none'",
          "object-src 'none'",
          "base-uri 'none'",
        ].join('; '),
      }],
    }];
  },
};

export default nextConfig;
