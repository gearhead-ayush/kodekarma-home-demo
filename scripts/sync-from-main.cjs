/**
 * Sync the homepage from the main repo into this demo, then re-apply the
 * demo-only tweaks:
 *   1. internal links in data.ts -> absolute https://www.kodekarma.dev URLs
 *   2. avatar paths prefixed with the base path (for GitHub Pages sub-path)
 *
 * Usage:  node scripts/sync-from-main.cjs [path-to-learnwithchirag]
 */
const fs = require('fs');
const path = require('path');

const mainRepo = path.resolve(process.argv[2] || path.join(__dirname, '..', '..', 'learnwithchirag'));
const src = path.join(mainRepo, 'src', 'app', 'components', 'AiHome');
const dest = path.join(__dirname, '..', 'src', 'components', 'AiHome');

if (!fs.existsSync(src)) {
  console.error(`Homepage source not found: ${src}`);
  process.exit(1);
}

fs.rmSync(dest, { recursive: true, force: true });
fs.cpSync(src, dest, { recursive: true });
console.log(`copied ${src} -> ${dest}`);

// The pricing page needs the full app (payments, auth): not part of this homepage-only demo.
fs.rmSync(path.join(dest, 'pricing'), { recursive: true, force: true });

// Public avatars (learner photos + Chirag's portrait)
const pubSrc = path.join(mainRepo, 'public');
const pubDest = path.join(__dirname, '..', 'public');
fs.readdirSync(pubSrc)
  .filter((f) => /^avatar_.*\.(png|webp)$/.test(f))
  .forEach((f) => fs.copyFileSync(path.join(pubSrc, f), path.join(pubDest, f)));
console.log('copied public avatars');

const dataPath = path.join(dest, 'data.ts');
let d = fs.readFileSync(dataPath, 'utf8');

// 1. LINKS -> absolute URLs (in-page anchors stay local)
const start = d.indexOf('export const LINKS = {');
const end = d.indexOf('};', start);
if (start < 0 || end < 0) throw new Error('LINKS block not found in data.ts');
const links = d
  .slice(start, end)
  .replace(/'\/#([a-z-]+)'/g, "'#$1'")
  .replace(/'(\/[^'#][^']*)'/g, "'https://www.kodekarma.dev$1'");
d = d.slice(0, start) + links + d.slice(end);

// 2. avatars -> base-path aware
d = d.replace(/avatar: '\/(avatar_[a-z]+\.(?:png|webp))'/g, 'avatar: `${BASE}/$1`');
if (!d.includes('const BASE =')) {
  d = d.replace(
    'export const LINKS = {',
    "/** Base path for public assets (set when hosted under a sub-path, e.g. GitHub Pages). */\n" +
      "const BASE = process.env.NEXT_PUBLIC_BASE_PATH || '';\n\nexport const LINKS = {"
  );
}
fs.writeFileSync(dataPath, d, 'utf8');
console.log('re-applied demo link + avatar tweaks');
