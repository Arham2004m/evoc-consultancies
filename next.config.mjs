const securityHeaders = [
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
];

// `npm run build:preview` sets PREVIEW_BASE_PATH (see .env.preview) and writes a static copy to `out/`
// for GitHub Pages. That host cannot resize images or send custom headers, so both are left out.
const previewPath = process.env.PREVIEW_BASE_PATH;

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // The page's CSS is small, so it travels with the HTML and the first paint needs no extra request.
  experimental: { inlineCss: true },
  images: { formats: ['image/avif', 'image/webp'], qualities: [60, 75], unoptimized: Boolean(previewPath) },
  ...(previewPath
    ? { output: 'export', basePath: previewPath }
    : { headers: async () => [{ source: '/:path*', headers: securityHeaders }] }),
};

export default nextConfig;
