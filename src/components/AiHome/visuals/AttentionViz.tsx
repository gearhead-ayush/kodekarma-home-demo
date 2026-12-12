'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { useInView, useReducedMotion } from 'framer-motion';
import { cx } from '../primitives';

const TOKENS = ['The', 'agent', 'called', 'a', 'tool', 'so', 'it', 'got', 'fresh', 'data'];

/** Hand-tuned "attention" for a few interesting query tokens. */
const OVERRIDES: Record<number, Record<number, number>> = {
  1: { 0: 0.35 },
  2: { 1: 0.45, 4: 0.3 },
  4: { 2: 0.4, 3: 0.25 },
  5: { 2: 0.35, 7: 0.3 },
  6: { 1: 0.55, 4: 0.2 },
  7: { 6: 0.4, 1: 0.25 },
  9: { 8: 0.5, 4: 0.2 },
};

function weightsFor(q: number) {
  const w = TOKENS.map((_, k) => {
    if (OVERRIDES[q]?.[k] !== undefined) return OVERRIDES[q][k];
    if (k === q) return 0.18;
    if (k === q - 1) return 0.08;
    return 0.02;
  });
  const sum = w.reduce((a, b) => a + b, 0);
  return w.map((x) => x / sum);
}

const CYCLE = [6, 9, 2, 7, 4, 5];

/**
 * Attention visualiser: queries on top, keys below, line weight = attention.
 * Auto-cycles through interesting tokens; hover or focus to pick your own.
 */
export default function AttentionViz() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.4 });
  const [q, setQ] = useState(6);
  const [manual, setManual] = useState(false);
  const w = useMemo(() => weightsFor(q), [q]);

  useEffect(() => {
    if (reduce || manual || !inView) return undefined;
    const id = window.setInterval(() => {
      setQ((cur) => CYCLE[(CYCLE.indexOf(cur) + 1) % CYCLE.length]);
    }, 1800);
    return () => window.clearInterval(id);
  }, [reduce, manual, inView]);

  const col = (i: number) => ((i + 0.5) / TOKENS.length) * 100;
  const top = w
    .map((x, k) => ({ k, x }))
    .filter((e) => e.k !== q)
    .sort((a, b) => b.x - a.x)[0];

  return (
    <div ref={ref} className="flex h-full flex-col" onMouseLeave={() => setManual(false)}>
      {/* Queries */}
      <div
        className="grid"
        style={{ gridTemplateColumns: `repeat(${TOKENS.length}, minmax(0, 1fr))` }}
      >
        {TOKENS.map((t, i) => (
          <button
            key={`q-${t}-${i}`}
            type="button"
            aria-pressed={q === i}
            aria-label={`Show attention for “${t}”`}
            onMouseEnter={() => {
              setManual(true);
              setQ(i);
            }}
            onFocus={() => {
              setManual(true);
              setQ(i);
            }}
            onClick={() => setQ(i)}
            className={cx(
              'aih-focus mx-0.5 truncate rounded-md border px-0.5 py-1.5 text-center text-[11px] transition-all sm:text-[12px]',
              q === i
                ? 'border-signal/70 bg-signal/15 text-paper shadow-[0_0_16px_-4px_#22D3EE]'
                : 'border-white/10 bg-white/[0.03] text-paper-muted hover:text-paper'
            )}
          >
            {t}
          </button>
        ))}
      </div>

      {/* Attention lines */}
      <svg
        aria-hidden
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        className="h-[120px] w-full"
      >
        <defs>
          <linearGradient id="kk-attn" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#22D3EE" />
            <stop offset="100%" stopColor="#8B7CFF" />
          </linearGradient>
        </defs>
        {w.map((x, k) => (
          <line
            // eslint-disable-next-line react/no-array-index-key
            key={k}
            x1={col(q)}
            y1={2}
            x2={col(k)}
            y2={98}
            stroke="url(#kk-attn)"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
            strokeWidth={0.5 + x * 9}
            strokeOpacity={Math.min(1, 0.12 + x * 1.8)}
            style={{ transition: 'all 0.45s ease' }}
          />
        ))}
      </svg>

      {/* Keys, shaded by weight */}
      <div
        className="grid"
        style={{ gridTemplateColumns: `repeat(${TOKENS.length}, minmax(0, 1fr))` }}
      >
        {TOKENS.map((t, k) => (
          <span
            key={`k-${t}-${k}`}
            className="mx-0.5 truncate rounded-md border border-white/10 px-0.5 py-1.5 text-center text-[11px] text-paper transition-colors duration-500 sm:text-[12px]"
            style={{ backgroundColor: `rgba(139,124,255,${Math.min(0.75, w[k] * 1.6)})` }}
          >
            {t}
          </span>
        ))}
      </div>

      <p className="mt-auto pt-5 font-mono text-[11px] text-paper-muted">
        <span className="text-signal">“{TOKENS[q]}”</span> attends most to{' '}
        <span className="text-iris">“{TOKENS[top.k]}”</span>{' '}
        <span className="text-paper-faint">({top.x.toFixed(2)})</span>
        <span className="text-paper-faint"> · hover any word</span>
      </p>
    </div>
  );
}
