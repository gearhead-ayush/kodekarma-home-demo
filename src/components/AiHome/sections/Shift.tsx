'use client';

import { useRef, useState } from 'react';
import {
  animate,
  motion,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion';
import { cx, Section, SectionHeading } from '../primitives';
import { SHIFT_ROWS } from '../data';

/**
 * Before/after as a split-screen wipe. The wipe is driven by scroll until
 * the visitor takes over with the toggle or the slider.
 */
export default function Shift() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const manual = useRef(false);
  const v = useMotionValue(reduce ? 100 : 0); // 0 = before, 100 = after
  const [value, setValue] = useState(reduce ? 100 : 0);

  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.7', 'end 0.55'] });

  useMotionValueEvent(scrollYProgress, 'change', (p) => {
    if (manual.current || reduce) return;
    v.set(Math.min(100, Math.max(0, p * 100)));
  });
  useMotionValueEvent(v, 'change', (x) => setValue(Math.round(x)));

  const afterClip = useTransform(v, (x) => `inset(0 ${100 - x}% 0 0)`);
  const beforeClip = useTransform(v, (x) => `inset(0 0 0 ${x}%)`);
  // Phones: text wraps differently in each state, so crossfade instead of wiping.
  const beforeFade = useTransform(v, [35, 65], [1, 0]);
  const afterFade = useTransform(v, [35, 65], [0, 1]);
  const handleLeft = useTransform(v, (x) => `${x}%`);
  const dividerLeft = useTransform(v, (x) => `calc(var(--lab) + (100% - var(--lab)) * ${x / 100})`);

  const snapTo = (target: number) => {
    manual.current = true;
    animate(v, target, { duration: reduce ? 0 : 0.8, ease: [0.16, 1, 0.3, 1] });
  };

  const showingAfter = value >= 50;

  return (
    <Section id="what-changed" labelledBy="shift-title">
      <SectionHeading
        id="shift-title"
        index="01"
        label="what changed"
        title={
          <>
            “Is AI replacing me?”
            <br />
            <span className="aih-grad-text">Wrong question.</span>
          </>
        }
        intro="The right one is: “what do I do now that the robot writes the boilerplate?” Short answer: the interesting parts. Here’s what moved."
      />

      <div className="mt-12 md:mt-14">
        {/* Controls */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div
            role="group"
            aria-label="Compare the engineer before and after AI"
            className="aih-glass inline-flex rounded-full p-1 font-mono text-[12px]"
          >
            {[
              { label: 'before', target: 0, active: !showingAfter },
              { label: 'the AI era', target: 100, active: showingAfter },
            ].map((b) => (
              <button
                key={b.label}
                type="button"
                aria-pressed={b.active}
                onClick={() => snapTo(b.target)}
                className={cx(
                  'aih-focus rounded-full px-4 py-1.5 transition-all',
                  b.active
                    ? 'bg-gradient-to-r from-iris-deep to-[#3B82F6] text-white shadow-[0_0_20px_-4px_#6D5BFF]'
                    : 'text-paper-muted hover:text-paper'
                )}
              >
                {b.label}
              </button>
            ))}
          </div>
          <p aria-hidden className="font-mono text-[11px] text-paper-faint">
            {reduce ? 'use the toggle to compare' : 'scroll, toggle or drag to compare'}
          </p>
        </div>

        {/* Rows */}
        <div
          ref={ref}
          className="aih-glass relative rounded-3xl px-5 [--lab:0px] md:px-10 md:[--lab:220px]"
        >
          {!reduce && (
            <div
              aria-hidden
              className="pointer-events-none absolute inset-y-0 left-10 right-10 z-10 hidden md:block"
            >
              <motion.div
                className="absolute inset-y-6 w-px bg-gradient-to-b from-iris via-signal to-iris shadow-[0_0_16px_2px_rgba(34,211,238,0.5)]"
                style={{ left: dividerLeft }}
              >
                <span className="absolute -left-[4px] top-0 h-[9px] w-[9px] rounded-full bg-iris shadow-[0_0_10px_#8B7CFF]" />
                <span className="absolute -left-[4px] bottom-0 h-[9px] w-[9px] rounded-full bg-signal shadow-[0_0_10px_#22D3EE]" />
              </motion.div>
            </div>
          )}

          <ul className="divide-y divide-white/[0.06]">
            {SHIFT_ROWS.map((row) => (
              <li
                key={row.label}
                className="grid gap-3 py-6 md:grid-cols-[220px_1fr] md:gap-0 md:py-7"
              >
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-iris md:pt-2.5">
                  {row.label}
                </p>
                <div className="relative grid">
                  {/* Before */}
                  <motion.p
                    style={{ ['--clip' as string]: beforeClip, ['--fade' as string]: beforeFade }}
                    aria-hidden={showingAfter}
                    className="col-start-1 row-start-1 font-display max-md:[opacity:var(--fade)] md:[clip-path:var(--clip)] text-[20px] font-medium leading-[1.3] tracking-[-0.02em] text-paper-faint line-through decoration-alert/60 decoration-1 md:text-[24px]"
                  >
                    {row.before}
                  </motion.p>
                  {/* After */}
                  <motion.p
                    style={{ ['--clip' as string]: afterClip, ['--fade' as string]: afterFade }}
                    aria-hidden={!showingAfter}
                    className="col-start-1 row-start-1 font-display max-md:[opacity:var(--fade)] md:[clip-path:var(--clip)] text-[20px] font-medium leading-[1.3] tracking-[-0.02em] text-paper md:text-[24px]"
                  >
                    {row.after}
                  </motion.p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* Slider */}
        <div className="mt-8 flex items-center gap-4 font-mono text-[11px] text-paper-muted">
          <span>before</span>
          <div className="relative h-6 flex-1">
            <input
              type="range"
              min={0}
              max={100}
              value={value}
              aria-label="Wipe between the engineer before AI and the AI-era engineer"
              aria-valuetext={`${value}% AI era`}
              onChange={(e) => {
                manual.current = true;
                v.set(Number(e.target.value));
              }}
              className="peer absolute inset-0 z-10 m-0 h-full w-full cursor-ew-resize opacity-0"
            />
            <div
              aria-hidden
              className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-white/10"
            />
            <motion.div
              aria-hidden
              className="absolute top-1/2 h-px -translate-y-1/2 bg-gradient-to-r from-iris to-signal"
              style={{ width: handleLeft }}
            />
            <motion.div
              aria-hidden
              className="absolute top-1/2 h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-signal shadow-[0_0_12px_#22D3EE] peer-focus-visible:ring-2 peer-focus-visible:ring-signal peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-ink"
              style={{ left: handleLeft }}
            />
          </div>
          <span className="text-signal">AI era</span>
        </div>
      </div>
    </Section>
  );
}
