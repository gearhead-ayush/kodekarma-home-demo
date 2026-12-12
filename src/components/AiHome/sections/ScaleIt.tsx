'use client';

import dynamic from 'next/dynamic';
import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useInView, useReducedMotion } from 'framer-motion';
import { cx, Reveal, Section, SectionHeading } from '../primitives';
import type { BotLine } from '../visuals/KarmaBot';
import { useBotTurn, useViewportShare } from '../visuals/botChannel';

const FloatingBot = dynamic(() => import('../visuals/FloatingBot'), { ssr: false });

/* ------------------------------------------------------------------
   "Scale it yourself": an architecture that grows from 100 users to
   10M users + AI. Everything below is illustrative, not a benchmark.
   ------------------------------------------------------------------ */

interface Stage {
  users: string;
  short: string;
  broke: string | null;
  added: string;
  metrics: { latency: string; uptime: string; cost: string };
  bot: BotLine[];
}

const STAGES: Stage[] = [
  {
    users: '100 users',
    short: '100',
    broke: null,
    added: 'One app server and one database. That’s it, and that’s correct.',
    metrics: { latency: '45 ms', uptime: '99.0%', cost: '$20/mo' },
    bot: [
      { tag: '100 users', text: 'With **100 users**, one server and one database is perfect. Don’t over-engineer it.' },
      { tag: '100 users', text: 'Seriously. **Microservices for 100 users** is how weekends disappear.' },
    ],
  },
  {
    users: '10k users',
    short: '10k',
    broke: 'The single server hits 100% CPU at lunchtime.',
    added: 'A load balancer spreads traffic across several stateless app servers.',
    metrics: { latency: '80 ms', uptime: '99.9%', cost: '$400/mo' },
    bot: [
      { tag: '10k users', text: 'At **10k users** one server melts. A **load balancer** spreads traffic across many.' },
      { tag: '10k users', text: 'The servers are **stateless**, so any of them can handle any request. That’s the trick.' },
    ],
  },
  {
    users: '1M users',
    short: '1M',
    broke: 'The database is drowning in the same reads, over and over.',
    added: 'A Redis cache answers hot reads in microseconds. A CDN serves static files from the edge.',
    metrics: { latency: '60 ms', uptime: '99.95%', cost: '$6k/mo' },
    bot: [
      { tag: '1M users', text: 'The database is drowning in reads. A **cache** answers the hot ones in microseconds.' },
      { tag: '1M users', text: 'A **CDN** serves images and JS from near the user, so they never touch your servers.' },
    ],
  },
  {
    users: '10M users',
    short: '10M',
    broke: 'Writes pile up and slow jobs time out requests.',
    added: 'Sharded database with read replicas. Slow work moves to a queue and background workers.',
    metrics: { latency: '90 ms', uptime: '99.99%', cost: '$48k/mo' },
    bot: [
      { tag: '10M users', text: 'At **10M users** writes pile up. **Sharding** splits the data across many databases.' },
      { tag: '10M users', text: 'Slow work goes on a **queue**, and workers handle it in the background. No more timeouts.' },
    ],
  },
  {
    users: '10M users + AI',
    short: '+ AI',
    broke: 'Product wants an AI assistant. For all 10M users. By next quarter.',
    added: 'An LLM gateway with a semantic cache, a GPU pool for inference, and a vector DB for retrieval.',
    metrics: { latency: '600 ms TTFT', uptime: '99.95%', cost: '$140k/mo' },
    bot: [
      { tag: '+ AI', text: 'Now add AI. Same system design, new parts: an **LLM gateway**, a **GPU pool**, a **vector DB**.' },
      { tag: '+ AI', text: 'A **semantic cache** reuses answers to similar questions. It can cut the GPU bill dramatically.' },
      { tag: '+ AI', text: 'This is **AI system design**: everything you just saw, plus a model in the middle.' },
    ],
  },
];

type Kind = 'client' | 'sd' | 'ai';

interface NodeDef {
  id: string;
  label: string;
  x: number;
  y: number;
  from: number; // first stage it appears in
  kind: Kind;
  /** Label overrides from a given stage onwards. */
  relabel?: { at: number; label: string };
}

const W = 1000;
const H = 460;

const NODES: NodeDef[] = [
  { id: 'users', label: 'Users', x: 70, y: 230, from: 0, kind: 'client' },
  { id: 'lb', label: 'Load balancer', x: 245, y: 230, from: 1, kind: 'sd' },
  { id: 'cdn', label: 'CDN', x: 245, y: 95, from: 2, kind: 'sd' },
  { id: 'app1', label: 'App server', x: 430, y: 230, from: 0, kind: 'sd' },
  { id: 'app2', label: 'App server', x: 430, y: 150, from: 1, kind: 'sd' },
  { id: 'app3', label: 'App server', x: 430, y: 310, from: 1, kind: 'sd' },
  { id: 'cache', label: 'Redis cache', x: 620, y: 120, from: 2, kind: 'sd' },
  { id: 'llm', label: 'LLM gateway', x: 620, y: 230, from: 4, kind: 'ai' },
  { id: 'queue', label: 'Queue', x: 620, y: 345, from: 3, kind: 'sd' },
  { id: 'db', label: 'Database', x: 800, y: 230, from: 0, kind: 'sd', relabel: { at: 3, label: 'Sharded DB' } },
  { id: 'gpu', label: 'GPU pool', x: 800, y: 75, from: 4, kind: 'ai' },
  { id: 'workers', label: 'Workers', x: 800, y: 395, from: 3, kind: 'sd' },
  { id: 'replicas', label: 'Read replicas', x: 895, y: 150, from: 3, kind: 'sd' },
  { id: 'vector', label: 'Vector DB', x: 905, y: 310, from: 4, kind: 'ai' },
];

interface EdgeDef {
  a: string;
  b: string;
  from: number;
  until?: number; // last stage it is shown in
}

const EDGES: EdgeDef[] = [
  { a: 'users', b: 'app1', from: 0, until: 0 },
  { a: 'users', b: 'lb', from: 1 },
  { a: 'users', b: 'cdn', from: 2 },
  { a: 'lb', b: 'app1', from: 1 },
  { a: 'lb', b: 'app2', from: 1 },
  { a: 'lb', b: 'app3', from: 1 },
  { a: 'app1', b: 'db', from: 0 },
  { a: 'app2', b: 'cache', from: 2 },
  { a: 'cache', b: 'db', from: 2 },
  { a: 'app3', b: 'queue', from: 3 },
  { a: 'queue', b: 'workers', from: 3 },
  { a: 'workers', b: 'db', from: 3 },
  { a: 'db', b: 'replicas', from: 3 },
  { a: 'app1', b: 'llm', from: 4 },
  { a: 'llm', b: 'gpu', from: 4 },
  { a: 'llm', b: 'vector', from: 4 },
];

const byId = Object.fromEntries(NODES.map((n) => [n.id, n])) as Record<string, NodeDef>;

const KIND_STYLE: Record<Kind, string> = {
  client: 'border-white/15 bg-ink-800 text-paper',
  sd: 'border-iris/40 bg-ink-850 text-paper',
  ai: 'border-signal/50 bg-ink-850 text-paper',
};
const KIND_DOT: Record<Kind, string> = {
  client: 'bg-paper-muted',
  sd: 'bg-iris shadow-[0_0_6px_#8B7CFF]',
  ai: 'bg-signal shadow-[0_0_6px_#22D3EE]',
};

export default function ScaleIt() {
  const reduce = useReducedMotion();
  const [stage, setStage] = useState(reduce ? STAGES.length - 1 : 0);
  const [manual, setManual] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);
  const inView = useInView(cardRef, { amount: 0.4 });

  // KarmaBot guide: only while this section owns the screen
  const share = useViewportShare(cardRef);
  const botTurn = useBotTurn('scale', share, 0.35);

  // Autoplay through the stages until the visitor takes over
  useEffect(() => {
    if (reduce || manual || !inView) return undefined;
    const id = window.setInterval(() => setStage((s) => (s + 1) % STAGES.length), 4800);
    return () => window.clearInterval(id);
  }, [reduce, manual, inView]);

  const pick = (i: number) => {
    setManual(true);
    setStage(i);
  };

  const current = STAGES[stage];
  const visible = (n: NodeDef) => stage >= n.from;
  const isNew = (n: NodeDef) => n.from === stage && stage > 0;

  return (
    <Section id="scale" labelledBy="scale-title">
      <FloatingBot active={botTurn} id="scale-karmabot" lines={current.bot} interval={5200} bubbleWidth={320} />

      <SectionHeading
        id="scale-title"
        index="02"
        label="system design, live"
        title={
          <>
            Scale it yourself.
            <br />
            <span className="aih-grad-text">From 100 users to 10 million.</span>
          </>
        }
        intro="Every big system started as one server. Push it through each growth stage and watch what breaks, what you add, and why. That’s system design. Then we add AI."
      />

      <Reveal className="mt-12 md:mt-14">
        <div ref={cardRef} className="aih-glass rounded-3xl p-4 md:p-6">
          {/* Stage picker */}
          <div
            role="group"
            aria-label="Number of users"
            className="flex flex-wrap items-center gap-2 border-b border-white/[0.06] pb-4"
          >
            <span className="mr-2 font-mono text-[11px] uppercase tracking-[0.16em] text-paper-muted">users</span>
            {STAGES.map((s, i) => (
              <button
                key={s.short}
                type="button"
                aria-pressed={stage === i}
                onClick={() => pick(i)}
                className={cx(
                  'aih-focus rounded-full border px-3.5 py-1.5 font-mono text-[12px] transition-all',
                  stage === i
                    ? i === STAGES.length - 1
                      ? 'border-signal/70 bg-signal/15 text-paper shadow-[0_0_18px_-4px_#22D3EE]'
                      : 'border-iris/70 bg-iris/20 text-paper shadow-[0_0_18px_-4px_#8B7CFF]'
                    : 'border-white/10 text-paper-muted hover:text-paper'
                )}
              >
                {s.short}
              </button>
            ))}
            <span className="ml-auto hidden font-mono text-[11px] text-paper-faint sm:inline">
              {manual ? 'click any stage' : 'auto-playing · click to take over'}
            </span>
          </div>

          <div className="mt-5 grid gap-6 lg:grid-cols-[1fr_300px]">
            {/* Architecture diagram */}
            <div className="overflow-x-auto">
              <div className="relative aspect-[1000/460] min-w-[560px] rounded-2xl border border-white/[0.06] bg-ink-950/60">
                <div aria-hidden className="aih-dots-bg absolute inset-0 rounded-2xl opacity-60" />

                <svg aria-hidden viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
                  {EDGES.map((e) => {
                    const on = stage >= e.from && (e.until === undefined || stage <= e.until);
                    const a = byId[e.a];
                    const b = byId[e.b];
                    const ai = a.kind === 'ai' || b.kind === 'ai';
                    return (
                      <line
                        key={`${e.a}-${e.b}`}
                        x1={a.x}
                        y1={a.y}
                        x2={b.x}
                        y2={b.y}
                        vectorEffect="non-scaling-stroke"
                        stroke={ai ? '#22D3EE' : '#8B7CFF'}
                        strokeWidth={1.5}
                        strokeDasharray="4 6"
                        className={cx('transition-opacity duration-500', on && !reduce && 'animate-dash-flow')}
                        style={{ opacity: on ? 0.75 : 0 }}
                      />
                    );
                  })}
                </svg>

                {NODES.map((n) => {
                  const show = visible(n);
                  const label = n.relabel && stage >= n.relabel.at ? n.relabel.label : n.label;
                  return (
                    <div
                      key={n.id}
                      aria-hidden={!show}
                      className={cx(
                        'absolute flex -translate-x-1/2 -translate-y-1/2 items-center gap-1.5 whitespace-nowrap rounded-lg border px-2.5 py-1.5 text-[12px] font-medium transition-all duration-500',
                        KIND_STYLE[n.kind],
                        show ? 'scale-100 opacity-100' : 'pointer-events-none scale-75 opacity-0',
                        isNew(n) && (n.kind === 'ai' ? 'shadow-[0_0_24px_-4px_#22D3EE]' : 'shadow-[0_0_24px_-4px_#8B7CFF]')
                      )}
                      style={{ left: `${(n.x / W) * 100}%`, top: `${(n.y / H) * 100}%` }}
                    >
                      <span className={cx('h-1.5 w-1.5 rounded-full', KIND_DOT[n.kind])} />
                      {label}
                      {isNew(n) && (
                        <span
                          className={cx(
                            'ml-1 rounded-full px-1.5 py-px font-mono text-[9px] uppercase tracking-wider',
                            n.kind === 'ai' ? 'bg-signal/20 text-signal' : 'bg-iris/25 text-[#C4BBFF]'
                          )}
                        >
                          new
                        </span>
                      )}
                    </div>
                  );
                })}

                <div className="absolute bottom-2.5 left-3 flex gap-4 font-mono text-[10px] text-paper-muted">
                  <span className="flex items-center gap-1.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-iris" /> system design
                  </span>
                  <span className="flex items-center gap-1.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-signal" /> ai
                  </span>
                </div>
              </div>
            </div>

            {/* Stage story + metrics */}
            <div aria-live="polite" className="flex flex-col">
              <AnimatePresence mode="wait">
                <motion.div
                  key={stage}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25 }}
                >
                  <p className="font-display text-[26px] font-semibold tracking-[-0.03em] text-paper">
                    {current.users}
                  </p>
                  {current.broke ? (
                    <p className="mt-3 text-[14px] leading-relaxed text-paper">
                      <span className="mr-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-alert">what broke</span>
                      {current.broke}
                    </p>
                  ) : (
                    <p className="mt-3 text-[14px] leading-relaxed text-paper">
                      <span className="mr-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-signal">status</span>
                      Everything works. Enjoy it while it lasts.
                    </p>
                  )}
                  <p className="mt-3 text-[14px] leading-relaxed text-paper-muted">
                    <span className="mr-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-iris">what we added</span>
                    {current.added}
                  </p>
                </motion.div>
              </AnimatePresence>

              <dl className="mt-5 grid grid-cols-3 gap-2 lg:mt-auto">
                {(
                  [
                    ['latency', current.metrics.latency],
                    ['uptime', current.metrics.uptime],
                    ['cost', current.metrics.cost],
                  ] as const
                ).map(([k, v]) => (
                  <div key={k} className="rounded-xl border border-white/[0.06] bg-ink-950/50 px-2.5 py-2">
                    <dt className="font-mono text-[9.5px] uppercase tracking-[0.14em] text-paper-faint">{k}</dt>
                    <dd className="mt-1 font-mono text-[13px] font-semibold text-paper">{v}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-2 font-mono text-[10px] text-paper-faint">illustrative numbers, not a benchmark</p>
            </div>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
