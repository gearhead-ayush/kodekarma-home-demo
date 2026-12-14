'use client';

import { useRef } from 'react';
import { AnimatePresence, motion, useInView } from 'framer-motion';
import { progress, useTimeline } from '../lib/useTimeline';
import { highlightLine } from '../lib/highlight';
import { cx, StatusDot } from '../primitives';

/* ---------------------------------------------------------------
   Script: the agent adds a rate limiter, a test fails, it finds the
   missing decrement, patches one line, and the suite goes green.
   Everything on screen is derived from a single clock `t` (ms).
   --------------------------------------------------------------- */

const CODE = [
  'const CAP = 20, RATE = 5; // per second',
  'const buckets = new Map<string, Bucket>();',
  '',
  'export function allow(key: string, cost = 1) {',
  '  const now = Date.now();',
  '  const b = buckets.get(key) ?? fresh(now);',
  '  const dt = (now - b.at) / 1000;',
  '  b.tokens = Math.min(CAP, b.tokens + dt * RATE);',
  '  b.at = now;',
  '  buckets.set(key, b);',
  '  if (b.tokens < cost) return 429;',
  '  return 200;',
  '}',
];
const FULL = CODE.join('\n');
const FIX_AFTER = 10; // patch is inserted after this line index
const FIX_LINE = '  b.tokens -= cost;';

const T = {
  codeStart: 1300,
  codeEnd: 4300,
  run1: 4700,
  run1Results: [5200, 5500, 5800],
  debug: 6600,
  fix: 7400,
  run2: 8200,
  run2Results: [8600, 8800, 9000],
  done: 9600,
  end: 14500,
};

const TRACE = [
  { at: 200, tag: 'plan', text: 'read src/api/chat.ts — no limiter on /v1/chat' },
  { at: 800, tag: 'plan', text: 'add per-key token bucket → limiter.ts' },
  { at: T.codeStart, tag: 'write', text: 'limiter.ts (13 lines)' },
  { at: T.run1, tag: 'tool', text: 'run_tests("limiter")' },
  { at: T.debug, tag: 'debug', text: 'bucket never drains — missing decrement' },
  { at: T.fix, tag: 'patch', text: '+1 line · limiter.ts:12' },
  { at: T.run2, tag: 'tool', text: 'run_tests("limiter")' },
  { at: T.done, tag: 'done', text: '3/3 passing · human may now take credit' },
];

const TESTS = [
  'allows a burst up to CAP',
  'refills at RATE tokens/sec',
  'returns 429 once the bucket is empty',
];

function phaseOf(t: number) {
  if (t < T.codeStart) return { label: 'planning', tone: 'idle' as const };
  if (t < T.run1) return { label: 'writing code', tone: 'signal' as const };
  if (t < T.debug) return { label: 'running tests', tone: 'signal' as const };
  if (t < T.fix) return { label: 'debugging', tone: 'alert' as const };
  if (t < T.run2) return { label: 'patching', tone: 'signal' as const };
  if (t < T.done) return { label: 're-running tests', tone: 'signal' as const };
  return { label: 'all tests passing', tone: 'signal' as const };
}

function fmtClock(ms: number) {
  const s = Math.floor(ms / 1000);
  const tenth = Math.floor((ms % 1000) / 100);
  return `00:${String(s).padStart(2, '0')}.${tenth}`;
}

export default function HeroAgentEditor() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.25 });
  const { t } = useTimeline(T.end, { active: inView });

  const typed = Math.round(progress(t, T.codeStart, T.codeEnd) * FULL.length);
  const typing = t >= T.codeStart && t < T.codeEnd;
  const visibleLines = typed > 0 ? FULL.slice(0, typed).split('\n') : [];
  const patched = t >= T.fix;

  const lines: Array<{ text: string; added?: boolean }> = visibleLines.map((text) => ({ text }));
  if (patched) {
    lines.splice(FIX_AFTER + 1, 0, { text: FIX_LINE, added: true });
  }

  const trace = TRACE.filter((e) => t >= e.at);
  const latest = trace[trace.length - 1];
  const phase = phaseOf(t);

  const work = progress(t, 0, T.done);
  const tokens = Math.round(2431 * work);
  const ctx = (6.1 + 12.3 * work).toFixed(1);

  // Terminal
  const secondRun = t >= T.run2;
  const runStarted = t >= T.run1;
  const results = secondRun ? T.run2Results : T.run1Results;
  const shown = results.filter((at) => t >= at).length;
  const failing = !secondRun;
  const allIn = shown === TESTS.length;

  return (
    <div
      ref={ref}
      role="img"
      aria-label="Animated demo: an AI agent writes a rate limiter in TypeScript, runs the tests, sees one fail, patches a missing line, and re-runs the suite until all three tests pass."
      className="aih-grad-border relative w-full overflow-hidden rounded-2xl bg-ink-850/85 shadow-[0_40px_120px_-40px_rgba(0,0,0,0.9)] backdrop-blur-xl"
    >
      {/* Chrome */}
      <div className="flex items-center justify-between border-b border-ink-600 px-4 py-2.5">
        <div className="flex items-center gap-3">
          <span aria-hidden className="flex gap-1.5">
            <span className="h-2 w-2 rounded-full bg-ink-500" />
            <span className="h-2 w-2 rounded-full bg-ink-500" />
            <span className="h-2 w-2 rounded-full bg-ink-500" />
          </span>
          <span className="rounded-md bg-iris/15 px-2 py-0.5 font-mono text-[11px] text-paper">
            limiter.ts
          </span>
          <span className="hidden font-mono text-[11px] text-paper-faint sm:inline">
            limiter.test.ts
          </span>
        </div>
        <span className="flex items-center gap-2 font-mono text-[11px] text-paper-muted">
          <StatusDot tone={phase.tone} live={t < T.done} />
          agent · {t < T.done ? 'live' : 'idle'}
        </span>
      </div>

      {/* Task prompt */}
      <div className="flex items-start gap-2 border-b border-ink-600 bg-ink-800/60 px-4 py-2.5 font-mono text-[11.5px] leading-5">
        <span className="text-iris">›</span>
        <span className="text-paper">add rate limiting to /v1/chat — 20 req burst, 5/s refill</span>
      </div>

      {/* Code */}
      <div className="relative h-[262px] overflow-x-auto overflow-y-hidden px-0 py-2.5 font-mono text-[11px] leading-[17px] sm:text-[12px]">
        <AnimatePresence initial={false}>
          {lines.map((line, i) => (
            <motion.div
              // eslint-disable-next-line react/no-array-index-key
              key={line.added ? 'fix' : `l${i - (patched && i > FIX_AFTER + 1 ? 1 : 0)}`}
              initial={line.added ? { opacity: 0, height: 0 } : false}
              animate={{ opacity: 1, height: 17 }}
              transition={{ duration: 0.35 }}
              className={cx(
                'flex overflow-hidden whitespace-pre pr-4',
                line.added && 'bg-signal/10 shadow-[inset_2px_0_0_#22D3EE]'
              )}
            >
              <span className="w-10 shrink-0 select-none pr-3 text-right text-paper-faint/70">
                {line.added ? <span className="text-signal">+</span> : i + 1}
              </span>
              <span>
                {highlightLine(line.text)}
                {typing && i === lines.length - 1 && (
                  <span
                    aria-hidden
                    className="ml-px inline-block h-[14px] w-[7px] translate-y-[2px] animate-blink bg-signal"
                  />
                )}
              </span>
            </motion.div>
          ))}
        </AnimatePresence>
        {t < T.codeStart && (
          <div className="flex px-4 font-mono text-paper-faint">
            <span className="mr-2">thinking</span>
            <span className="animate-blink">▍</span>
          </div>
        )}
      </div>

      {/* Trace + terminal */}
      <div className="grid border-t border-ink-600 sm:grid-cols-[1.1fr_1fr]">
        <div className="hidden h-[138px] overflow-hidden border-r border-ink-600 px-4 py-2.5 sm:block">
          <p className="mb-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-paper-faint">
            agent trace
          </p>
          <ul className="space-y-0.5 font-mono text-[11px] leading-[17px]">
            {trace.slice(-5).map((e) => (
              <motion.li
                key={e.at}
                initial={{ opacity: 0, x: -6 }}
                animate={{ opacity: 1, x: 0 }}
                className="flex gap-2"
              >
                <span className="shrink-0 text-paper-faint">{fmtClock(e.at)}</span>
                <span
                  className={cx(
                    'w-11 shrink-0',
                    e.tag === 'debug'
                      ? 'text-alert'
                      : e.tag === 'done'
                        ? 'text-signal'
                        : 'text-paper'
                  )}
                >
                  {e.tag}
                </span>
                <span className="truncate text-paper-muted">{e.text}</span>
              </motion.li>
            ))}
          </ul>
        </div>

        <div className="h-[138px] overflow-hidden px-4 py-2.5 font-mono text-[11px] leading-[16px]">
          <p className="mb-1.5 text-[10px] uppercase tracking-[0.16em] text-paper-faint">
            terminal
          </p>
          {runStarted ? (
            <div key={secondRun ? 'run2' : 'run1'}>
              <p className="text-paper">
                <span className="text-paper-faint">$</span> pnpm test limiter
              </p>
              {TESTS.slice(0, shown).map((name, i) => {
                const fail = failing && i === 2;
                return (
                  <div key={name}>
                    <p className={cx('truncate', fail ? 'text-alert' : 'text-paper-muted')}>
                      <span className={fail ? 'text-alert' : 'text-signal'}>
                        {fail ? '✗' : '✓'}
                      </span>{' '}
                      {name}
                    </p>
                    {fail && (
                      <p className="truncate pl-3 text-alert/80">expected 429, received 200</p>
                    )}
                  </div>
                );
              })}
              {allIn && (
                <p className={cx('mt-1', failing ? 'text-alert' : 'text-signal')}>
                  {failing ? '2 passed · 1 failed' : '3 passed · 0.41s'}
                </p>
              )}
            </div>
          ) : (
            <p className="text-paper-faint">
              $ <span className="animate-blink">▍</span>
            </p>
          )}
        </div>
      </div>

      {/* Status bar */}
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 border-t border-ink-600 bg-ink-950/60 px-4 py-2 font-mono text-[10.5px] text-paper-muted">
        <span className="flex min-w-0 items-center gap-2">
          <StatusDot tone={phase.tone} />
          <span className="truncate">
            {phase.label}
            <span className="text-paper-faint sm:hidden">{latest ? ` · ${latest.text}` : ''}</span>
          </span>
        </span>
        <span className="flex items-center gap-3 tabular-nums">
          <span className="hidden items-center gap-2 sm:flex">
            ctx
            <span aria-hidden className="relative h-1 w-16 overflow-hidden rounded-full bg-ink-600">
              <span
                className="absolute inset-y-0 left-0 bg-gradient-to-r from-iris to-signal"
                style={{ width: `${(Number(ctx) / 128) * 100 * 3}%` }}
              />
            </span>
            {ctx}k/128k
          </span>
          <span>tok {tokens.toLocaleString('en-US')}</span>
          <span className="hidden sm:inline">ttft 212ms</span>
        </span>
      </div>
    </div>
  );
}
