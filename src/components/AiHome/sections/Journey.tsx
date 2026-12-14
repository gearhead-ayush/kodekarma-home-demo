'use client';

import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import {
  IconBroadcast,
  IconCpu,
  IconLayoutDashboard,
  IconServer2,
  IconTopologyStar3,
} from '@tabler/icons-react';
import { ArrowRight, cx, Reveal, Section, SectionHeading } from '../primitives';
import { COURSES, LINKS, type Course } from '../data';

const ICONS: Record<Course['id'], typeof IconCpu> = {
  'frontend-sd': IconLayoutDashboard,
  'backend-sd': IconServer2,
  'ai-engineering': IconCpu,
  'ai-sd': IconTopologyStar3,
};

const LIVE_DOTS = 16;

/** High-level learning journey: 4 courses on one path, with live sessions running alongside. */
export default function Journey() {
  const reduce = useReducedMotion();

  return (
    <Section id="journey" labelledBy="journey-title">
      <SectionHeading
        id="journey-title"
        index="05"
        label="the roadmap"
        title={
          <>
            Your roadmap.
            <br />
            <span className="aih-grad-text">From system design to AI.</span>
          </>
        }
        intro="Every course on KodeKarma sits on this path. System design first, then AI, then both together, with live sessions all the way."
      />

      <div className="relative mt-14 md:mt-16">
        {/* The path (desktop): base line + drawn gradient line + travelling signal */}
        <div aria-hidden className="absolute left-[12.5%] right-[12.5%] top-7 hidden h-px md:block">
          <div className="absolute inset-0 bg-white/10" />
          <motion.div
            className="absolute inset-0 origin-left bg-gradient-to-r from-iris via-[#3B82F6] to-signal shadow-[0_0_12px_rgba(139,124,255,0.7)]"
            initial={reduce ? false : { scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
          />
          {!reduce && (
            <span className="aih-travel absolute top-1/2 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white shadow-[0_0_14px_4px_rgba(34,211,238,0.8)]" />
          )}
        </div>

        <ol className="relative grid gap-4 md:grid-cols-4">
          {COURSES.map((c, i) => {
            const Icon = ICONS[c.id];
            return (
              <li key={c.id}>
                <Reveal delay={0.1 * i} className="h-full">
                  <div className="flex h-full flex-col items-center">
                    {/* Mobile connector between stacked stations */}
                    {i > 0 && (
                      <span
                        aria-hidden
                        className="-mt-4 mb-1 h-8 w-px bg-gradient-to-b from-iris/0 via-iris to-signal md:hidden"
                      />
                    )}
                    {/* Station */}
                    <span className="relative z-10 flex h-14 w-14 items-center justify-center rounded-full border border-iris/60 bg-ink-850 text-paper shadow-[0_0_24px_-6px_#8B7CFF]">
                      <Icon size={24} stroke={1.6} aria-hidden />
                      <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-gradient-to-br from-iris to-signal font-mono text-[10px] font-bold text-white">
                        {i + 1}
                      </span>
                    </span>

                    {/* Course card */}
                    {/* Same violet→cyan gradient border on every card */}
                    <div className="aih-glass aih-grad-border relative mt-5 flex w-full flex-1 flex-col rounded-3xl p-5 text-left">
                      <h3 className="font-display text-[20px] font-semibold leading-tight tracking-[-0.02em] text-paper">
                        {c.title}
                      </h3>
                      <p className="mt-1.5 text-[14.5px] leading-relaxed text-paper-muted">
                        {c.outcome}
                      </p>
                      <ul className="mt-4 flex flex-wrap gap-1.5">
                        {c.topics.map((t) => (
                          <li
                            key={t}
                            className="rounded-full border border-iris/25 bg-iris/[0.08] px-2.5 py-0.5 font-mono text-[11px] text-paper"
                          >
                            {t}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </Reveal>
              </li>
            );
          })}
        </ol>

        {/* Live sessions lane */}
        <Reveal delay={0.2} className="mt-6">
          <div className="aih-glass relative overflow-hidden rounded-3xl p-5 md:p-6">
            <div className="grid items-center gap-5 md:grid-cols-[260px_1fr]">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-alert/80 to-iris text-white shadow-[0_0_24px_-6px_#FF6B8B]">
                  <IconBroadcast size={22} stroke={1.7} aria-hidden />
                </span>
                <span>
                  <span className="block font-display text-[18px] font-semibold text-paper">
                    Live sessions
                  </span>
                  <span className="block text-[13.5px] text-paper-muted">
                    Alongside every step
                  </span>
                </span>
              </div>

              <div>
                <div aria-hidden className="relative flex h-6 items-center justify-between">
                  <span className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 border-t border-dashed border-white/15" />
                  {Array.from({ length: LIVE_DOTS }, (_, d) => (
                    <span
                      // eslint-disable-next-line react/no-array-index-key
                      key={d}
                      className={cx(
                        'relative h-2.5 w-2.5 rounded-full',
                        d % 4 === 0
                          ? 'bg-alert shadow-[0_0_10px_#FF6B8B]'
                          : 'bg-iris/70 shadow-[0_0_8px_#8B7CFF]',
                        !reduce && 'animate-pulse-dot'
                      )}
                      style={reduce ? undefined : { animationDelay: `${d * 0.12}s` }}
                    />
                  ))}
                </div>
                <p className="mt-3 flex flex-wrap gap-x-5 gap-y-1 font-mono text-[11.5px] text-paper-muted">
                  <span>
                    <span className="text-alert">●</span> live builds
                  </span>
                  <span>
                    <span className="text-iris">●</span> design reviews
                  </span>
                  <span>
                    <span className="text-signal">●</span> open Q&amp;A
                  </span>
                </p>
              </div>
            </div>
          </div>
        </Reveal>

        {/* One place to see everything */}
        <Reveal
          delay={0.25}
          className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row"
        >
          <Link href={LINKS.courses} className="aih-btn-primary">
            Explore all courses <ArrowRight />
          </Link>
          <Link href={LINKS.live} className="aih-btn-ghost">
            <IconBroadcast size={18} stroke={1.7} aria-hidden /> See live sessions
          </Link>
        </Reveal>
      </div>
    </Section>
  );
}
