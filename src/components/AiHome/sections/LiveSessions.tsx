'use client';

import Link from 'next/link';
import {
  ArrowRight,
  Aurora,
  PlaceholderTag,
  Reveal,
  Section,
  SectionHeading,
  StatusDot,
} from '../primitives';
import { LINKS, LIVE_PERKS, LIVE_SESSIONS } from '../data';

/** Upcoming live sessions. Schedule data is PLACEHOLDER (see data.ts). */
export default function LiveSessions() {
  return (
    <Section id="live" labelledBy="live-title" className="isolate overflow-hidden">
      <Aurora className="top-1/4" intensity={0.4} />

      <SectionHeading
        id="live-title"
        index="07"
        label="live sessions"
        title={
          <>
            Learn it live.
            <br />
            <span className="aih-grad-text">Ask the awkward questions.</span>
          </>
        }
        intro="Pre-recorded videos can’t tell you why your agent is stuck in a loop. A practitioner on a live call can. Usually in about four seconds."
      />

      {/* Perks */}
      <div className="mt-12 grid gap-4 md:mt-14 md:grid-cols-3">
        {LIVE_PERKS.map((p, i) => (
          <Reveal key={p.title} delay={0.06 * i}>
            <div className="aih-glass h-full rounded-3xl p-6">
              <span className="font-mono text-[11px] text-iris">
                {String(i + 1).padStart(2, '0')}
              </span>
              <h3 className="mt-3 font-display text-[19px] font-semibold tracking-[-0.03em] text-paper">
                {p.title}
              </h3>
              <p className="mt-2 text-[15px] leading-relaxed text-paper-muted">{p.text}</p>
            </div>
          </Reveal>
        ))}
      </div>

      {/* Schedule */}
      <Reveal className="mt-10">
        <div className="aih-glass aih-grad-border relative overflow-hidden rounded-3xl">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.06] px-6 py-4">
            <p className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-paper">
              <StatusDot live /> upcoming sessions
            </p>
            <PlaceholderTag>sample schedule: replace with real dates</PlaceholderTag>
          </div>

          <ul className="divide-y divide-white/[0.06]">
            {LIVE_SESSIONS.map((s) => (
              <li
                key={s.title}
                className="grid gap-4 px-6 py-6 md:grid-cols-[1fr_auto] md:items-center md:gap-10"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2 font-mono text-[11px]">
                    <span className="aih-chip border-signal/30 bg-signal/10 text-signal">
                      {s.format}
                    </span>
                    <span className="text-paper-muted">{s.duration}</span>
                    <span className="text-paper-faint">·</span>
                    <span className="text-paper-muted">with {s.host}</span>
                  </div>
                  <h3 className="mt-3 font-display text-[18px] font-semibold leading-snug tracking-[-0.02em] text-paper md:text-[20px]">
                    {s.title}
                  </h3>
                </div>
                <div className="flex flex-wrap items-center gap-4 md:flex-col md:items-end md:gap-3">
                  <span className="font-mono text-[12px] text-paper">{s.when}</span>
                  <Link href={LINKS.live} className="aih-btn-ghost px-5 py-2.5 text-[14px]">
                    Reserve a seat <ArrowRight />
                  </Link>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
    </Section>
  );
}
