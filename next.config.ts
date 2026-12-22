import type { NextConfig } from 'next';

const securityHeaders = [
  { key: 'X-DNS-Prefetch-Control', value: 'on' },
  { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' },
  { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
  {
    key: 'Content-Security-Policy',
    value: `frame-ancestors 'self' https://app.contentful.com https://app.eu.contentful.com`,
  },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'X-XSS-Protection', value: '1; mode=block' },
  { key: 'Referrer-Policy', value: 'no-referrer' },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  reactStrictMode: false,
  compress: true,
  compiler: {
    styledComponents: true,
  },
  images: {
    dangerouslyAllowLocalIP: process.env.ALLOW_LOCAL_IMAGE_IP === '1',
    remotePatterns: [
      { protocol: 'https', hostname: 'images.ctfassets.net' },
      { protocol: 'https', hostname: 'images.eu.ctfassets.net' },
      { protocol: 'https', hostname: 'downloads.ctfassets.net' },
    ],
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: securityHeaders,
      },
    ];
  },
  async rewrites() {
    return [
      { source: '/en-US', destination: '/' },
      { source: '/en-US/:path*', destination: '/:path*' },
      { source: '/de-DE', destination: '/' },
      { source: '/de-DE/:path*', destination: '/:path*' },
    ];
  },
};

export default nextConfig;
