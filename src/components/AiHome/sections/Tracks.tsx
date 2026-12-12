'use client';

import Link from 'next/link';
import { useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { ArrowRight, cx, Reveal, Section, SectionHeading } from '../primitives';
import { TRACKS, type Track } from '../data';

function Difficulty({ level, label }: { level: Track['level']; label: string }) {
  return (
    <span className="flex items-center gap-2">
      <span aria-hidden className="flex items-end gap-[3px]">
        {[1, 2, 3].map((n) => (
          <span
            key={n}
            className={cx(
              'w-[4px] rounded-full',
              n <= level
                ? 'bg-gradient-to-t from-iris to-signal shadow-[0_0_6px_rgba(34,211,238,0.6)]'
                : 'bg-white/10'
            )}
            style={{ height: 4 + n * 3 }}
          />
        ))}
      </span>
      <span>{label}</span>
    </span>
  );
}

export default function Tracks() {
  const listRef = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: listRef, offset: ['start 0.75', 'end 0.6'] });
  const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 });

  return (
    <Section id="roadmap" labelledBy="tracks-title">
      <SectionHeading
        id="tracks-title"
        index="06"
        label="the kodekarma path"
        title={
          <>
            One route.
            <br />
            <span className="aih-grad-text">Five stops.</span>
          </>
        }
        intro="System design first, AI engineering next, then both together in the capstone. Every track ends with something you actually built, not a certificate you’ll forget to add to LinkedIn."
      />

      <ol ref={listRef} className="relative mt-12 md:mt-14">
        {/* Rail */}
        <span aria-hidden className="absolute bottom-10 left-[19px] top-10 w-px bg-white/10" />
        <motion.span
          aria-hidden
          className="absolute bottom-10 left-[19px] top-10 w-px origin-top bg-gradient-to-b from-iris via-[#3B82F6] to-signal shadow-[0_0_12px_rgba(139,124,255,0.8)]"
          style={{ scaleY: fill }}
        />

        {TRACKS.map((track, i) => (
          <li key={track.id} className="relative pb-6 pl-14 last:pb-0 md:pl-16">
            {/* Stop marker */}
            <span
              aria-hidden
              className="absolute left-0 top-7 flex h-10 w-10 items-center justify-center rounded-full border border-iris/50 bg-ink-850 font-mono text-[11px] text-paper shadow-[0_0_20px_-4px_rgba(139,124,255,0.8)]"
            >
              {String(i + 1).padStart(2, '0')}
            </span>

            <Reveal delay={0.05 * i}>
              <Link
                href={track.href}
                className="aih-focus aih-glass aih-glass-hover group block rounded-3xl p-5 md:p-6"
              >
                <div className="grid gap-6 lg:grid-cols-[1.1fr_1.2fr_auto] lg:items-start lg:gap-10">
                  <div>
                    {i === 0 && (
                      <p className="aih-chip mb-4 border-signal/30 bg-signal/10 uppercase tracking-[0.16em] text-signal">
                        start here
                      </p>
                    )}
                    <h3 className="font-display text-[22px] font-semibold leading-tight tracking-[-0.03em] text-paper md:text-[26px]">
                      {track.title}
                    </h3>
                    <p className="mt-2 text-[15px] leading-relaxed text-paper-muted">
                      {track.promise}
                    </p>
                  </div>

                  <div className="rounded-2xl border border-white/[0.06] bg-ink-950/50 p-4">
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-iris">
                      you&apos;ll build
                    </p>
                    <p className="mt-2 text-[15px] leading-relaxed text-paper">{track.build}</p>
                  </div>

                  <div className="flex flex-row flex-wrap items-center justify-between gap-x-6 gap-y-3 font-mono text-[11px] text-paper-muted lg:flex-col lg:items-end lg:justify-start">
                    <Difficulty level={track.level} label={track.levelLabel} />
                    <span>
                      {track.duration} · {track.modules} modules
                    </span>
                    <span className="flex items-center gap-2 text-paper transition-colors group-hover:text-signal">
                      enter track
                      <ArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
                    </span>
                  </div>
                </div>
              </Link>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  );
}
