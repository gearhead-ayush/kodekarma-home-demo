'use client';

import { cx, Reveal, Section, SectionHeading } from '../primitives';
import { AI_PROBLEMS, CLASSIC_PROBLEMS, type DesignProblem } from '../data';

function Level({ level, ai }: { level: DesignProblem['level']; ai?: boolean }) {
  return (
    <span aria-label={`Difficulty ${level} of 3`} className="flex items-end gap-[3px]">
      {[1, 2, 3].map((n) => (
        <span
          key={n}
          className={cx(
            'w-[4px] rounded-full',
            n <= level ? (ai ? 'bg-signal' : 'bg-iris') : 'bg-white/10'
          )}
          style={{ height: 4 + n * 3 }}
        />
      ))}
    </span>
  );
}

function ProblemCard({ p, ai, i }: { p: DesignProblem; ai?: boolean; i: number }) {
  return (
    <Reveal delay={0.04 * i} className="h-full">
      <article
        className={cx(
          'aih-glass aih-glass-hover group flex h-full flex-col rounded-2xl p-5',
          ai && 'border-signal/20'
        )}
      >
        <div className="flex items-start justify-between gap-3">
          <p className={cx('font-mono text-[10px] uppercase tracking-[0.16em]', ai ? 'text-signal' : 'text-iris')}>
            design {ai ? '· ai' : ''}
          </p>
          <Level level={p.level} ai={ai} />
        </div>
        <h3 className="mt-2 font-display text-[19px] font-semibold tracking-[-0.02em] text-paper">{p.title}</h3>
        <p className="mt-1.5 flex-1 text-[14px] leading-relaxed text-paper-muted">{p.pitch}</p>
        <ul className="mt-4 flex flex-wrap gap-1.5">
          {p.concepts.map((c) => (
            <li
              key={c}
              className={cx(
                'rounded-full border px-2 py-0.5 font-mono text-[10.5px]',
                ai ? 'border-signal/25 bg-signal/[0.06] text-paper' : 'border-iris/25 bg-iris/[0.08] text-paper'
              )}
            >
              {c}
            </li>
          ))}
        </ul>
      </article>
    </Reveal>
  );
}

/** Gallery of the system design problems learners work through, classic and AI-era. */
export default function DesignProblems() {
  return (
    <Section id="design" labelledBy="design-title">
      <SectionHeading
        id="design-title"
        index="05"
        label="what you’ll design"
        title={
          <>
            From URL shorteners
            <br />
            <span className="aih-grad-text">to ChatGPT.</span>
          </>
        }
        intro="The classic problems every senior engineer should be able to design on a whiteboard, and the AI-era ones nobody had to design five years ago. Same fundamentals, bigger stakes."
      />

      <div className="mt-12 md:mt-14">
        <p className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-iris">
          <span aria-hidden className="h-px w-5 bg-iris" /> classic system design
        </p>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {CLASSIC_PROBLEMS.map((p, i) => (
            <ProblemCard key={p.title} p={p} i={i} />
          ))}
        </div>

        <p className="mt-10 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-signal">
          <span aria-hidden className="h-px w-5 bg-signal" /> ai-era system design
        </p>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {AI_PROBLEMS.map((p, i) => (
            <ProblemCard key={p.title} p={p} ai i={i} />
          ))}
        </div>
      </div>
    </Section>
  );
}
