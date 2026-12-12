'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { cx } from '../primitives';

const PROMPT = 'The best way to learn AI engineering is to';

/** Candidate next tokens per step, with probabilities. */
const STEPS: Array<Array<[string, number]>> = [
  [
    [' build', 0.62],
    [' read', 0.14],
    [' watch', 0.11],
    [' ask', 0.08],
    [' panic', 0.05],
  ],
  [
    [' real', 0.48],
    [' things', 0.27],
    [' agents', 0.15],
    [' with', 0.07],
    [' vibes', 0.03],
  ],
  [
    [' projects', 0.71],
    [' systems', 0.16],
    [' apps', 0.09],
    [' demos', 0.03],
    [' bugs', 0.01],
  ],
  [
    ['.', 0.66],
    [' live', 0.2],
    [' daily', 0.09],
    ['!', 0.04],
    [' forever', 0.01],
  ],
];

/** Which candidate each temperature picks at each step. High temp = "creative". */
const PICKS = { low: [0, 0, 0, 0], high: [4, 4, 4, 4] } as const;
type Temp = keyof typeof PICKS;

/**
 * Next-token prediction: probability bars for the candidates, the sampler
 * picks one, appends it, repeats. Temperature toggle changes the picks.
 */
export default function NextToken() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.4 });
  const [temp, setTemp] = useState<Temp>('low');
  const [step, setStep] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [out, setOut] = useState<string[]>([]);

  // Reduced motion: show the finished sentence.
  useEffect(() => {
    if (reduce) {
      setOut(STEPS.map((c, i) => c[PICKS[temp][i]][0]));
      setStep(STEPS.length - 1);
      setPicked(PICKS[temp][STEPS.length - 1]);
    }
  }, [reduce, temp]);

  useEffect(() => {
    if (reduce || !inView) return undefined;
    let t: number;
    if (step >= STEPS.length) {
      t = window.setTimeout(() => {
        setOut([]);
        setStep(0);
        setPicked(null);
      }, 2600);
    } else if (picked === null) {
      t = window.setTimeout(() => setPicked(PICKS[temp][step]), 1100);
    } else {
      t = window.setTimeout(() => {
        setOut((o) => [...o, STEPS[step][picked][0]]);
        setPicked(null);
        setStep((s) => s + 1);
      }, 750);
    }
    return () => window.clearTimeout(t);
  }, [step, picked, inView, reduce, temp]);

  const changeTemp = (next: Temp) => {
    setTemp(next);
    setOut([]);
    setStep(0);
    setPicked(null);
  };

  const cands = STEPS[Math.min(step, STEPS.length - 1)];
  const done = step >= STEPS.length;

  return (
    <div ref={ref} className="flex h-full flex-col">
      {/* Output */}
      <p className="min-h-[72px] text-[17px] leading-relaxed text-paper-muted">
        {PROMPT}
        {out.map((tok, i) => (
          <motion.span
            // eslint-disable-next-line react/no-array-index-key
            key={`${tok}-${i}`}
            initial={{ opacity: 0, filter: 'blur(6px)' }}
            animate={{ opacity: 1, filter: 'blur(0px)' }}
            className={cx('font-medium', temp === 'high' ? 'text-alert' : 'text-signal')}
          >
            {tok}
          </motion.span>
        ))}
        {!done && (
          <span aria-hidden className="ml-0.5 inline-block animate-blink text-iris">
            ▍
          </span>
        )}
      </p>

      {/* Candidate bars */}
      <ul className="mt-4 space-y-2" aria-label="Candidate next tokens">
        {cands.map(([tok, p], i) => {
          const chosen = picked === i;
          return (
            <li
              key={`${step}-${tok}`}
              className="grid grid-cols-[84px_1fr_40px] items-center gap-3 font-mono text-[11.5px]"
            >
              <span className={cx('truncate', chosen ? 'text-paper' : 'text-paper-muted')}>
                “{tok.trim() || tok}”
              </span>
              <span className="relative h-2 overflow-hidden rounded-full bg-white/[0.06]">
                <motion.span
                  className={cx(
                    'absolute inset-y-0 left-0 rounded-full',
                    chosen
                      ? temp === 'high'
                        ? 'bg-alert shadow-[0_0_12px_#FF6B8B]'
                        : 'bg-gradient-to-r from-iris to-signal shadow-[0_0_12px_#22D3EE]'
                      : 'bg-iris/35'
                  )}
                  initial={{ width: 0 }}
                  animate={{ width: `${Math.max(3, p * 100)}%` }}
                  transition={{ duration: 0.7, delay: i * 0.06, ease: [0.16, 1, 0.3, 1] }}
                />
              </span>
              <span
                className={cx(
                  'text-right tabular-nums',
                  chosen ? 'text-paper' : 'text-paper-faint'
                )}
              >
                {p.toFixed(2)}
              </span>
            </li>
          );
        })}
      </ul>

      {/* Temperature */}
      <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-5">
        <div
          role="group"
          aria-label="Sampling temperature"
          className="inline-flex rounded-full border border-white/10 p-1 font-mono text-[11px]"
        >
          {(
            [
              ['low', 'temp 0.2'],
              ['high', 'temp 1.5'],
            ] as const
          ).map(([key, label]) => (
            <button
              key={key}
              type="button"
              aria-pressed={temp === key}
              onClick={() => changeTemp(key)}
              className={cx(
                'aih-focus rounded-full px-3 py-1 transition-colors',
                temp === key
                  ? key === 'high'
                    ? 'bg-alert/20 text-alert'
                    : 'bg-iris/25 text-paper'
                  : 'text-paper-muted hover:text-paper'
              )}
            >
              {label}
            </button>
          ))}
        </div>
        <span className="font-mono text-[11px] text-paper-faint">
          {temp === 'high' ? 'creative. a little too creative.' : 'sensible. mostly.'}
        </span>
      </div>
    </div>
  );
}
