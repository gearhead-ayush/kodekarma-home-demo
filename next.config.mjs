/**
 * Static export: `next build` writes plain HTML/CSS/JS to ./out — host it anywhere.
 *
 * GitHub Pages serves project sites under /<repo-name>/, so the workflow sets
 * NEXT_PUBLIC_BASE_PATH=/kodekarma-home-demo. Locally and on Netlify/Vercel it is
 * empty and the site is served from the root.
 */
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';

const nextConfig = {
  output: 'export',
  images: { unoptimized: true },
  trailingSlash: true,
  basePath,
  assetPrefix: basePath || undefined,
};

export default nextConfig;
