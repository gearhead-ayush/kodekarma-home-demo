'use client';

import Link from 'next/link';
import dynamic from 'next/dynamic';
import { useRef } from 'react';
import { useInView } from 'framer-motion';
import { ArrowRight, Aurora } from '../primitives';
import { LINKS } from '../data';

const NeuralField = dynamic(() => import('../visuals/NeuralField'), { ssr: false });
const FloatingBot = dynamic(() => import('../visuals/FloatingBot'), { ssr: false });

const CTA_LINES = [
  'Still scrolling? **The button’s right there**, human.',
  'I’d click it myself, but I don’t have hands. **Well, small ones.**',
  'Fun fact: **I can’t learn this for you.** Believe me, I tried.',
];

/** Final call to action. (File kept as Manifesto.tsx; the long manifesto text was cut for brevity.) */
export default function Manifesto() {
  const ctaRef = useRef<HTMLElement>(null);
  const ctaInView = useInView(ctaRef, { amount: 0.35 });

  return (
    <>
      {/* KarmaBot drops in from the top while the CTA is on screen, then jumps back out */}
      <FloatingBot active={ctaInView} id="cta-karmabot" lines={CTA_LINES} />

      <section
        ref={ctaRef}
        aria-labelledby="cta-title"
        className="px-4 py-14 sm:px-6 md:py-20 lg:px-8"
      >
        <div className="aih-grad-border relative isolate mx-auto max-w-6xl overflow-hidden rounded-[32px] bg-ink-850 px-6 py-14 md:px-14 md:py-16">
          <Aurora intensity={0.9} />
          <NeuralField
            density={0.7}
            className="pointer-events-none absolute inset-0 -z-10 h-full w-full opacity-70 [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]"
          />

          <div className="relative flex flex-col items-center text-center">
            <p className="aih-chip uppercase tracking-[0.16em]">
              <span className="text-iris">›</span> begin session
            </p>
            <h2
              id="cta-title"
              className="mt-5 max-w-3xl font-display text-[34px] font-semibold leading-[1.05] tracking-[-0.04em] text-paper md:text-[54px]"
            >
              Your AI-era journey <span className="aih-grad-text">starts today.</span>
            </h2>
            <p className="mt-5 max-w-md text-[16px] leading-relaxed text-paper-muted">
              The best time to learn this was two years ago. The second-best time has a big button.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href={LINKS.courses} className="aih-btn-primary px-7 py-3.5">
                Explore courses <ArrowRight />
              </Link>
              <Link href={LINKS.live} className="aih-btn-ghost px-7 py-3.5">
                Join a live session
              </Link>
            </div>
            <p className="mt-4 font-mono text-[11px] text-paper-faint">
              live sessions · real projects · no GPU required
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
