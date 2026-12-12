'use client';

import Link from 'next/link';
import dynamic from 'next/dynamic';
import { useRef } from 'react';
import {
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from 'framer-motion';
import { ArrowRight, Aurora, Eyebrow } from '../primitives';
import { LINKS, MANIFESTO } from '../data';

const NeuralField = dynamic(() => import('../visuals/NeuralField'), { ssr: false });
const FloatingBot = dynamic(() => import('../visuals/FloatingBot'), { ssr: false });

const CTA_LINES = [
  'Still scrolling? **The button’s right there**, human.',
  'I’d click it myself, but I don’t have hands. **Well, small ones.**',
  'Fun fact: **I can’t learn this for you.** Believe me, I tried.',
];

const WORDS = MANIFESTO.flatMap((sentence, si) =>
  sentence.split(' ').map((w, wi, arr) => ({ w, si, last: wi === arr.length - 1 }))
);

function Word({ word, i, p }: { word: string; i: number; p: MotionValue<number> }) {
  const start = i / WORDS.length;
  const opacity = useTransform(p, [start, start + 1.5 / WORDS.length], [0.14, 1]);
  return <motion.span style={{ opacity }}>{word}</motion.span>;
}

export default function Manifesto() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.8', 'end 0.55'] });
  const ctaRef = useRef<HTMLElement>(null);
  const ctaInView = useInView(ctaRef, { amount: 0.35 });

  return (
    <>
      <section aria-labelledby="manifesto-title" className="px-4 py-20 sm:px-6 md:py-28 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <Eyebrow index="09">manifesto</Eyebrow>
          <h2 id="manifesto-title" className="sr-only">
            Manifesto
          </h2>
          <div
            ref={ref}
            className="mt-8 font-display text-[26px] font-semibold leading-[1.22] tracking-[-0.03em] text-paper sm:text-[34px] md:text-[42px]"
          >
            {reduce
              ? MANIFESTO.map((s) => (
                  <p key={s} className="mb-[0.45em]">
                    {s}
                  </p>
                ))
              : MANIFESTO.map((sentence, si) => (
                  <p key={sentence} className="mb-[0.45em]">
                    {WORDS.map((x, i) =>
                      x.si === si ? (
                        // eslint-disable-next-line react/no-array-index-key
                        <span key={i}>
                          <Word word={x.w} i={i} p={scrollYProgress} />
                          {x.last ? '' : ' '}
                        </span>
                      ) : null
                    )}
                  </p>
                ))}
            <p className="aih-grad-text">Start here.</p>
          </div>
        </div>
      </section>

      {/* KarmaBot drops in from the top while the CTA is on screen, then jumps back out */}
      <FloatingBot active={ctaInView} id="cta-karmabot" lines={CTA_LINES} />

      {/* Final CTA */}
      <section
        ref={ctaRef}
        aria-labelledby="cta-title"
        className="px-4 pb-24 sm:px-6 md:pb-32 lg:px-8"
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
