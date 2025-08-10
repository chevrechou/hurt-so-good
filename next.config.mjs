// next.config.mjs
const isProd = process.env.NODE_ENV === 'production';

/** @type {import('next').NextConfig} */
const nextConfig = {
  async headers() {
    if (!isProd) return [];

    const csp = [
      "default-src 'self'",
      // you’re using the components, no external analytics script needed
      "script-src 'self' 'unsafe-inline' https://www.instagram.com https://platform.instagram.com",
      // allow Vercel beacons
      "connect-src 'self' https://vitals.vercel-insights.com https://*.vercel-insights.com https://*.vercel-analytics.com",
      // embeds
      "frame-src https://www.instagram.com https://www.google.com https://maps.googleapis.com",
      "style-src 'self' 'unsafe-inline'",
      "img-src * data: blob:",
      "font-src 'self'",
      "object-src 'none'",
      "base-uri 'self'",
      "form-action 'self'",
      "worker-src 'self' blob:"
    ].join('; ');

    return [
      {
        source: '/(.*)',
        headers: [
          { key: 'Content-Security-Policy', value: csp },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
        ],
      },
    ];
  },
};

export default nextConfig;
