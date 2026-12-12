'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'framer-motion';
import { cx } from '../primitives';

const LINES = [
  'beep boop. **3/3 tests passing.**',
  'I wrote the bug. I also **fixed it**. Teamwork.',
  'Relax, I’m here to **help**, not to take your job.',
  'Have you tried turning the **context window** off and on?',
  'Hallucinations: **0**. Confidence: **suspiciously high**.',
  'psst… the **human** is still the senior engineer here.',
  'Your monolith called. It wants a **load balancer**.',
  'I can write the code. **You** decide where the cache goes.',
];

/**
 * Wrap key words in **double asterisks** inside a bot line to highlight them
 * (rendered in cyan, semi-bold) so the bubble scans at a glance.
 */
function renderEmphasis(text: string): ReactNode[] {
  return text.split(/\*\*(.+?)\*\*/g).map((part, i) =>
    i % 2 === 1 ? (
      // eslint-disable-next-line react/no-array-index-key
      <span key={i} className="font-semibold text-signal">
        {part}
      </span>
    ) : (
      part
    )
  );
}

/** A bubble line: plain text, or text with a topic tag shown in the bubble header. */
export type BotLine = string | { tag: string; text: string };

/**
 * KarmaBot: the site's robot mascot. Perches on the hero editor, eyes follow
 * the cursor, blinks, antenna pulses, and it cycles through dev jokes.
 */
export default function KarmaBot({
  className,
  lines = LINES,
  size = 128,
  interval = 4200,
  bubbleWidth = 260,
}: {
  className?: string;
  /** Speech-bubble lines to rotate through. */
  lines?: BotLine[];
  /** Rendered robot size in px. */
  size?: number;
  /** ms each line stays on screen. */
  interval?: number;
  /** Speech-bubble width in px. */
  bubbleWidth?: number;
}) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const [line, setLine] = useState(0);

  const ex = useMotionValue(0);
  const ey = useMotionValue(0);
  const sx = useSpring(ex, { stiffness: 220, damping: 18 });
  const sy = useSpring(ey, { stiffness: 220, damping: 18 });

  // Eyes track the pointer
  useEffect(() => {
    if (reduce) return undefined;
    let raf = 0;
    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const el = ref.current;
        if (!el) return;
        const r = el.getBoundingClientRect();
        const cx0 = r.left + r.width / 2;
        const cy0 = r.top + r.height / 2;
        const dx = e.clientX - cx0;
        const dy = e.clientY - cy0;
        const d = Math.max(1, Math.hypot(dx, dy));
        ex.set((dx / d) * Math.min(7, d / 40));
        ey.set((dy / d) * Math.min(4, d / 60));
      });
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', onMove);
    };
  }, [reduce, ex, ey]);

  // New topic: start from its first line
  useEffect(() => {
    setLine(0);
  }, [lines]);

  // Rotate lines
  useEffect(() => {
    if (reduce) return undefined;
    const id = window.setInterval(() => setLine((n) => (n + 1) % lines.length), interval);
    return () => window.clearInterval(id);
  }, [reduce, lines, interval]);

  const current = lines[line % lines.length];
  const text = typeof current === 'string' ? current : current.text;
  const tag = typeof current === 'string' ? null : current.tag;

  return (
    <div ref={ref} aria-hidden className={cx('pointer-events-none select-none', className)}>
      <div className="relative flex items-end gap-3">
        {/* Speech bubble */}
        <div
          style={{ width: bubbleWidth }}
          className="relative mb-12 rounded-2xl rounded-br-sm border border-iris/30 bg-ink-800 px-4 py-3 font-sans text-[14px] font-medium leading-snug text-paper shadow-[0_12px_40px_-12px_rgba(0,0,0,0.9),0_0_0_1px_rgba(255,255,255,0.03)_inset]"
        >
          <span className="mb-2 flex items-center gap-2">
            <span className="flex items-center gap-1.5 text-[13px] font-bold">
              <span className="h-1.5 w-1.5 rounded-full bg-[#A497FF] shadow-[0_0_6px_#8B7CFF]" />
              <span className="bg-gradient-to-r from-[#C4B5FD] via-[#A497FF] to-[#60A5FA] bg-clip-text text-transparent">
                KarmaBot
              </span>
            </span>
            {tag && (
              <span className="rounded-full border border-iris/40 bg-iris/20 px-2 py-0.5 text-[11.5px] font-medium capitalize leading-none text-[#D4CEFF]">
                {tag}
              </span>
            )}
          </span>
          <AnimatePresence mode="wait">
            <motion.span
              key={`${tag ?? ''}-${line}`}
              className="block"
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.25 }}
            >
              {renderEmphasis(text)}
            </motion.span>
          </AnimatePresence>
        </div>

        {/* Robot */}
        <motion.div
          className="relative isolate"
          animate={reduce ? undefined : { y: [0, -5, 0] }}
          transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <svg
            width={size}
            height={size}
            viewBox="0 0 112 112"
            fill="none"
            className="overflow-visible"
          >
            <defs>
              <linearGradient id="kb-head" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#A497FF" />
                <stop offset="55%" stopColor="#6D5BFF" />
                <stop offset="100%" stopColor="#2B6CF6" />
              </linearGradient>
              <linearGradient id="kb-visor" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#0A0C1A" />
                <stop offset="100%" stopColor="#151933" />
              </linearGradient>
              <radialGradient id="kb-glow" cx="0.5" cy="0.5" r="0.5">
                <stop offset="0%" stopColor="#22D3EE" stopOpacity="0.9" />
                <stop offset="100%" stopColor="#22D3EE" stopOpacity="0" />
              </radialGradient>
            </defs>

            {/* Antenna */}
            <line
              x1="56"
              y1="22"
              x2="56"
              y2="8"
              stroke="#A497FF"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <circle
              cx="56"
              cy="7"
              r="11"
              fill="url(#kb-glow)"
              className="animate-pulse-dot"
              style={{ transformOrigin: '56px 7px' }}
            />
            <circle cx="56" cy="7" r="4.5" fill="#22D3EE" />

            {/* Ears */}
            <rect x="6" y="44" width="10" height="24" rx="5" fill="#4C3FD9" />
            <rect x="96" y="44" width="10" height="24" rx="5" fill="#4C3FD9" />

            {/* Head */}
            <rect x="14" y="22" width="84" height="68" rx="24" fill="url(#kb-head)" />
            <rect
              x="14"
              y="22"
              width="84"
              height="68"
              rx="24"
              stroke="white"
              strokeOpacity="0.25"
            />
            {/* Visor */}
            <rect x="24" y="36" width="64" height="38" rx="16" fill="url(#kb-visor)" />
            <rect
              x="24"
              y="36"
              width="64"
              height="38"
              rx="16"
              stroke="#22D3EE"
              strokeOpacity="0.35"
            />

            {/* Eyes (follow cursor + blink) */}
            <motion.g style={{ x: sx, y: sy }}>
              <g
                className={reduce ? undefined : 'animate-eye-blink'}
                style={{ transformOrigin: '56px 55px' }}
              >
                <rect x="38" y="47" width="10" height="16" rx="5" fill="#22D3EE" />
                <rect x="64" y="47" width="10" height="16" rx="5" fill="#22D3EE" />
                <rect
                  x="38"
                  y="47"
                  width="10"
                  height="16"
                  rx="5"
                  fill="#22D3EE"
                  filter="blur(4px)"
                  opacity="0.8"
                />
                <rect
                  x="64"
                  y="47"
                  width="10"
                  height="16"
                  rx="5"
                  fill="#22D3EE"
                  filter="blur(4px)"
                  opacity="0.8"
                />
              </g>
            </motion.g>

            {/* Smile */}
            <path
              d="M48 80 Q56 85 64 80"
              stroke="#E9E6FF"
              strokeOpacity="0.7"
              strokeWidth="2.5"
              strokeLinecap="round"
            />

            {/* Little hands gripping the editor edge */}
            <rect x="22" y="94" width="20" height="14" rx="7" fill="#6D5BFF" />
            <rect x="70" y="94" width="20" height="14" rx="7" fill="#6D5BFF" />
            <rect x="22" y="94" width="20" height="14" rx="7" stroke="white" strokeOpacity="0.2" />
            <rect x="70" y="94" width="20" height="14" rx="7" stroke="white" strokeOpacity="0.2" />
          </svg>
          {/* Dark halo keeps background effects from crossing the bot */}
          <div className="absolute -inset-x-8 -top-8 bottom-8 -z-20 rounded-full bg-[radial-gradient(closest-side,#05060F_50%,rgba(5,6,15,0.7)_72%,transparent_100%)]" />
          {/* Soft glow under the bot */}
          <div className="absolute inset-x-2 bottom-0 -z-10 h-10 rounded-full bg-iris/40 blur-2xl" />
        </motion.div>
      </div>
    </div>
  );
}
