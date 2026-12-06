/** @type {import('next').NextConfig} */
import { join } from 'path';

const nextConfig = {
  // Output target for Cloudflare Workers via OpenNext
  output: 'standalone',

  // Specify workspace root to avoid lockfile detection warnings
  outputFileTracingRoot: join(process.cwd()),

  // Experimental features for Cloudflare Workers
  // Note: OpenNext requires specific build configuration

  // Webpack configuration for path aliases
  webpack: (config) => {
    // Resolve @ aliases to src directory
    config.resolve.alias['@'] = join(process.cwd(), 'src');
    return config;
  },

  // Image configuration
  images: {
    // All images are local (public/images); no remote sources.
    remotePatterns: [],
    // Serve images as static files with no edge optimization.
    // On Cloudflare Workers via OpenNext the Cloudflare Images service
    // (the "IMAGES" binding) is plan-gated; when it is not actually serving,
    // the next/image optimization route (/_next/image) returns broken images
    // at the edge even though the originals are present in the asset bundle.
    // unoptimized makes next/image render plain static <img> tags served
    // directly from the assets, guaranteeing images are visible. This is the
    // recommended OpenNext/Cloudflare approach when the Images service is
    // unavailable. (We also removed the IMAGES binding from wrangler.jsonc.)
    unoptimized: true,
  },

  // Redirects - will be populated from T8 approval
  // Uncomment when redirect map is signed
  // async redirects() {
  //   return [
  //     {
  //       source: '/products.html?id=3',
  //       destination: '/products/oxyclozanide',
  //       permanent: true,
  //     },
  //     // ... additional redirects from T8
  //   ]
  // },

  // Security headers
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          // Security headers
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'X-Frame-Options',
            value: 'DENY',
          },
          {
            key: 'X-XSS-Protection',
            value: '1; mode=block',
          },
          // HSTS for production
          {
            key: 'Strict-Transport-Security',
            value: 'max-age=31536000; includeSubDomains',
          },
          // Content Security Policy is issued per request by src/middleware.ts
          // with a fresh nonce (see H-07 follow-up). It is intentionally NOT
          // declared here: a static `Content-Security-Policy` response header
          // would be enforced *in addition to* the middleware's nonce'd header,
          // and its `script-src 'self'` (no nonce) would still block the
          // inline flight/bootstrap scripts Next.js renders. The nonce is the
          // only mechanism that permits those scripts; 'unsafe-inline' is
          // deliberately absent.
          // Referrer Policy
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin',
          },
          // Permissions Policy
          {
            key: 'Permissions-Policy',
            value:
              'camera=(), microphone=(), geolocation=(), interest-cohort=()',
          },
        ],
      },
    ]
  },

  // Output directory for OpenNext
  // This configures the build output for Cloudflare Workers
  distDir: '.next',
};

export default nextConfig;
import('@opennextjs/cloudflare').then(m => m.initOpenNextCloudflareForDev());
