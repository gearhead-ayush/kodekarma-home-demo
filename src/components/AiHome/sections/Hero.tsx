'use client';

import Link from 'next/link';
import dynamic from 'next/dynamic';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Aurora, Eyebrow } from '../primitives';
import { LINKS } from '../data';

// The live editor is the heaviest thing above the fold, so split it into its own chunk.
const HeroAgentEditor = dynamic(() => import('./HeroAgentEditor'), {
  ssr: false,
  loading: () => <div className="aih-glass h-[516px] w-full rounded-2xl" aria-hidden />,
});
const NeuralField = dynamic(() => import('../visuals/NeuralField'), { ssr: false });
const KarmaBot = dynamic(() => import('../visuals/KarmaBot'), { ssr: false });

const LINE_A = 'Engineers who design systems and build with AI will replace those who don’t.';
const LINE_B = 'Become the first kind.';
const WORD_STEP = 0.075;

/** Headline that arrives like a model's token stream (word by word, de-blurring). */
function Streamed({ text, start }: { text: string; start: number }) {
  const reduce = useReducedMotion();
  const words = text.split(' ');
  return (
    <>
      {words.map((w, i) => (
        // eslint-disable-next-line react/no-array-index-key
        <span key={`${w}-${i}`}>
          <motion.span
            className="inline-block"
            initial={reduce ? false : { opacity: 0, filter: 'blur(10px)', y: 8 }}
            animate={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
            transition={{ delay: start + i * WORD_STEP, duration: 0.5, ease: 'easeOut' }}
          >
            {w}
          </motion.span>
          {i < words.length - 1 ? ' ' : ''}
        </span>
      ))}
    </>
  );
}

const WORDS_A = LINE_A.split(' ').length;
const TOKEN_COUNT = WORDS_A + LINE_B.split(' ').length;

export default function Hero() {
  const reduce = useReducedMotion();
  const lineBAt = 0.15 + WORDS_A * WORD_STEP + 0.2;
  const tail = lineBAt + 0.6;

  return (
    <section
      aria-labelledby="hero-title"
      className="relative isolate overflow-hidden px-4 pb-20 pt-10 sm:px-6 md:pb-24 md:pt-10 lg:px-8"
    >
      <Aurora />
      {/* Live neural-network field: nodes wire up and lean toward the cursor */}
      <NeuralField className="pointer-events-none absolute inset-0 -z-10 h-full w-full opacity-40 [mask-image:linear-gradient(to_bottom,black_70%,transparent)] lg:opacity-100 lg:[mask-image:linear-gradient(to_right,rgba(0,0,0,0.12)_0%,rgba(0,0,0,0.12)_45%,black_62%)]" />

      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-12 lg:grid-cols-[1fr_1fr] lg:gap-14">
        <div>
          <Eyebrow>system design + ai · 2026 edition</Eyebrow>

          <h1
            id="hero-title"
            className="mt-6 font-display text-[36px] font-semibold leading-[1.05] tracking-[-0.04em] text-paper [text-wrap:balance] sm:text-[46px] lg:text-[52px]"
          >
            <Streamed text={LINE_A} start={0.15} />{' '}
            <motion.span
              className="aih-grad-text inline"
              initial={reduce ? false : { opacity: 0, filter: 'blur(12px)' }}
              animate={{ opacity: 1, filter: 'blur(0px)' }}
              transition={{ delay: lineBAt, duration: 0.7, ease: 'easeOut' }}
            >
              {LINE_B}
            </motion.span>
          </h1>

          {/* Stream readout: the monospace motif, with a wink */}
          <motion.p
            aria-hidden
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: tail }}
            className="mt-5 font-mono text-[11px] text-paper-faint"
          >
            <span className="text-signal">●</span> stream complete · {TOKEN_COUNT} tokens · 0
            hallucinations (we checked)
          </motion.p>

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: tail + 0.1, duration: 0.6 }}
          >
            <p className="mt-7 max-w-xl text-[16px] leading-relaxed text-paper-muted">
              AI isn&apos;t coming for your job. It&apos;s coming for the{' '}
              <span className="text-paper">boring parts</span> of it. KodeKarma teaches the two
              skills that are left: <span className="text-paper">system design</span> (scale,
              caching, queues, databases) and <span className="text-paper">AI engineering</span>{' '}
              (LLMs, RAG, agents, evals), and how to combine them to build systems that hold up.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href={LINKS.courses} className="aih-btn-primary">
                Explore courses <ArrowRight />
              </Link>
              <Link href="#live" className="aih-btn-ghost">
                Join a live session
              </Link>
            </div>

            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 font-mono text-[11px] text-paper-muted">
              <li>
                <span className="text-signal">✓</span> live with practitioners
              </li>
              <li>
                <span className="text-signal">✓</span> system design + AI, together
              </li>
              <li>
                <span className="text-signal">✓</span> zero doom-posting
              </li>
            </ul>
          </motion.div>
        </div>

        <div className="relative sm:pt-[108px]">
          {/* KarmaBot perches on the editor, hands over its top edge */}
          <motion.div
            className="absolute right-6 top-2 z-20 hidden sm:block"
            initial={reduce ? false : { opacity: 0, y: 30, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ delay: 1.1, type: 'spring', stiffness: 180, damping: 14 }}
          >
            <KarmaBot size={110} />
          </motion.div>

          <motion.div
            className="aih-glow relative isolate"
            initial={reduce ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          >
            <HeroAgentEditor />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
