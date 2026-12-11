'use client';

import { MotionConfig } from 'framer-motion';
import type { ReactNode } from 'react';
import './tailwind.css';

/**
 * Root of the AI-era homepage. `.kk-ai` scopes the Tailwind reset and the
 * homepage-only overrides; MotionConfig makes every Framer animation honour
 * prefers-reduced-motion.
 */
export default function AiHomeShell({
  fontClassName,
  footer,
  children,
}: {
  fontClassName: string;
  footer?: ReactNode;
  children: ReactNode;
}) {
  return (
    <MotionConfig reducedMotion="user">
      <div className={`kk-ai ${fontClassName} bg-ink font-sans text-paper antialiased`}>
        <a
          href="#main"
          className="aih-focus sr-only z-50 rounded-md bg-signal px-4 py-2 text-ink focus:not-sr-only focus:fixed focus:left-4 focus:top-20"
        >
          Skip to content
        </a>
        <main id="main">{children}</main>
        {footer}
      </div>
    </MotionConfig>
  );
}
