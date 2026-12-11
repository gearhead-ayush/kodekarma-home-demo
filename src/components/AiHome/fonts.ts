import { Inter, Inter_Tight, JetBrains_Mono } from 'next/font/google';

/** Tight modern grotesk for headlines. */
const display = Inter_Tight({
  subsets: ['latin'],
  variable: '--aih-display',
  display: 'swap',
});

/** Body copy. */
const sans = Inter({
  subsets: ['latin'],
  variable: '--aih-sans',
  display: 'swap',
});

/** Monospace: used as a design motif for tokens, labels and readouts. */
const mono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--aih-mono',
  display: 'swap',
});

export const aiHomeFontVars = `${display.variable} ${sans.variable} ${mono.variable}`;
