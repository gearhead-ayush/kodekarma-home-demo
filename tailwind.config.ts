import type { Config } from 'tailwindcss';

/**
 * Tailwind is scoped to the AI-era homepage only.
 * - `preflight` is off so Tailwind's reset never touches the Mantine UI elsewhere.
 * - `content` only scans the AiHome folder, so no stray utilities leak into other pages.
 * A small scoped reset lives in src/app/components/AiHome/tailwind.css under `.kk-ai`.
 *
 * Theme: "Aurora". Deep-space base, violet → cyan glows, glass surfaces.
 */
const config: Config = {
  // `relative: true` resolves the glob against this file, not the process cwd,
  // so it works however/wherever the dev server was launched.
  content: {
    relative: true,
    files: ['./src/**/*.{ts,tsx}'],
  },
  corePlugins: { preflight: false },
  theme: {
    extend: {
      colors: {
        // Deep-space neutrals (backgrounds, surfaces, hairlines)
        ink: {
          DEFAULT: '#05060F',
          950: '#030409',
          900: '#05060F',
          850: '#0A0C1A',
          800: '#0E1122',
          700: '#151933',
          600: '#222848',
          500: '#323A66',
        },
        // Cool whites (text)
        paper: {
          DEFAULT: '#F4F6FF',
          muted: '#A3ABCB',
          faint: '#7A83A8',
        },
        // Cyan: "live / passing / active"
        signal: {
          DEFAULT: '#22D3EE',
          dim: '#0EA5B7',
        },
        // Violet: brand / primary
        iris: {
          DEFAULT: '#8B7CFF',
          deep: '#6D5BFF',
        },
        alert: '#FF6B8B',
        syn: {
          num: '#C4B5FD',
          str: '#7DD3FC',
        },
      },
      fontFamily: {
        display: ['var(--aih-display)', 'system-ui', 'sans-serif'],
        sans: ['var(--aih-sans)', 'system-ui', 'sans-serif'],
        mono: ['var(--aih-mono)', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      keyframes: {
        blink: { '0%, 49%': { opacity: '1' }, '50%, 100%': { opacity: '0' } },
        'pulse-dot': {
          '0%, 100%': { opacity: '1', transform: 'scale(1)' },
          '50%': { opacity: '0.35', transform: 'scale(0.8)' },
        },
        'dash-flow': { to: { strokeDashoffset: '-20' } },
        shimmer: { to: { backgroundPosition: '200% center' } },
        marquee: { from: { transform: 'translateX(0)' }, to: { transform: 'translateX(-50%)' } },
        'eye-blink': { '0%, 92%, 100%': { transform: 'scaleY(1)' }, '95%': { transform: 'scaleY(0.1)' } },
      },
      animation: {
        blink: 'blink 1s step-end infinite',
        'pulse-dot': 'pulse-dot 1.6s ease-in-out infinite',
        'dash-flow': 'dash-flow 0.9s linear infinite',
        shimmer: 'shimmer 6s linear infinite',
        marquee: 'marquee 60s linear infinite',
        'eye-blink': 'eye-blink 4.5s ease-in-out infinite',
      },
    },
  },
};

export default config;
