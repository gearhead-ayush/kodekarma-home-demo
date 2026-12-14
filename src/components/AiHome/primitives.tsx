'use client';

import { motion } from 'framer-motion';
import type { ReactNode } from 'react';

export function cx(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(' ');
}

const EASE = [0.16, 1, 0.3, 1] as const;

/** Fades content up as it enters the viewport (once). */
export function Reveal({
  children,
  delay = 0,
  y = 24,
  className,
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.8, ease: EASE, delay }}
    >
      {children}
    </motion.div>
  );
}

/** Standard section shell: consistent gutters, width and vertical rhythm. */
export function Section({
  id,
  labelledBy,
  className,
  innerClassName,
  children,
}: {
  id?: string;
  labelledBy?: string;
  className?: string;
  innerClassName?: string;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={cx('relative px-4 py-14 sm:px-6 md:py-[72px] lg:px-8', className)}
    >
      <div className={cx('mx-auto w-full max-w-6xl', innerClassName)}>{children}</div>
    </section>
  );
}

/** Terminal-style section label in a glass pill, e.g. `02 / the skill map`. */
export function Eyebrow({ index, children }: { index?: string; children: ReactNode }) {
  return (
    <p className="aih-chip uppercase tracking-[0.16em]">
      <span
        aria-hidden
        className="inline-block h-1.5 w-1.5 rounded-full bg-gradient-to-r from-iris to-signal shadow-[0_0_10px_#8B7CFF]"
      />
      {index && <span className="text-paper">{index}</span>}
      {index && (
        <span aria-hidden className="text-paper-faint">
          /
        </span>
      )}
      <span>{children}</span>
    </p>
  );
}

/** Drifting violet/cyan aurora glow. Place inside a `relative` parent. */
export function Aurora({ className, intensity = 1 }: { className?: string; intensity?: number }) {
  return (
    <div aria-hidden className={cx('aih-aurora -z-10', className)} style={{ opacity: intensity }}>
      <span className="left-[-10%] top-[-20%] h-[520px] w-[620px] bg-iris-deep/60" />
      <span className="right-[-12%] top-[5%] h-[440px] w-[520px] bg-signal/35 [animation-delay:-7s]" />
      <span className="bottom-[-25%] left-[30%] h-[420px] w-[560px] bg-[#3B5BFF]/40 [animation-delay:-14s]" />
    </div>
  );
}

export function SectionHeading({
  id,
  index,
  label,
  title,
  intro,
  className,
}: {
  id: string;
  index: string;
  label: string;
  title: ReactNode;
  intro?: ReactNode;
  className?: string;
}) {
  return (
    <Reveal className={cx('max-w-3xl', className)}>
      <Eyebrow index={index}>{label}</Eyebrow>
      <h2
        id={id}
        className="mt-5 font-display text-[32px] font-semibold leading-[1.12] tracking-[-0.02em] text-paper sm:text-[40px] md:text-[48px]"
      >
        {title}
      </h2>
      {intro && (
        <p className="mt-5 max-w-2xl text-[16px] leading-relaxed text-paper-muted">{intro}</p>
      )}
    </Reveal>
  );
}

/** Visible marker for anything that must be replaced with real data before launch. */
export function PlaceholderTag({ children = 'Placeholder' }: { children?: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-sm border border-dashed border-alert/70 px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-alert">
      {children}
    </span>
  );
}

export function ArrowRight({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 16 16"
      fill="none"
      className={cx('h-4 w-4', className)}
      stroke="currentColor"
      strokeWidth="1.5"
    >
      <path d="M2 8h11M9 4l4 4-4 4" strokeLinecap="square" />
    </svg>
  );
}

export function StatusDot({
  tone = 'signal',
  live = false,
}: {
  tone?: 'signal' | 'alert' | 'idle';
  live?: boolean;
}) {
  const color = {
    signal: 'bg-signal shadow-[0_0_8px_#22D3EE]',
    alert: 'bg-alert shadow-[0_0_8px_#FF6B8B]',
    idle: 'bg-paper-faint',
  }[tone];
  return (
    <span
      aria-hidden
      className={cx('inline-block h-1.5 w-1.5 rounded-full', color, live && 'animate-pulse-dot')}
    />
  );
}

/** Seeded PRNG so server and client render identical "random" layouts. */
export function seeded(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}
