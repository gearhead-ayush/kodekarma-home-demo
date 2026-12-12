'use client';

import { cx } from '../primitives';

/** Tokens with fake-but-plausible log-prob confidences: the "model output" motif. */
const ROW_A = [
  ['load_balancer', 0.97],
  ['attention', 0.98],
  ['embeddings', 0.94],
  ['sharding', 0.92],
  ['▸ tool_call', 0.91],
  ['RAG', 0.97],
  ['p99_latency', 0.9],
  ['context_window', 0.89],
  ['agents', 0.96],
  ['evals', 0.93],
  ['CAP_theorem', 0.88],
  ['MCP', 0.9],
  ['temperature=0.2', 0.88],
  ['vector_db', 0.95],
] as const;

const ROW_B = [
  ['<|system|>', 0.99],
  ['message_queue', 0.93],
  ['fine-tuning', 0.86],
  ['KV-cache', 0.92],
  ['cache_hit', 0.96],
  ['guardrails', 0.94],
  ['semantic_cache', 0.9],
  ['rate_limiter', 0.94],
  ['streaming…', 0.97],
  ['LLM-as-judge', 0.87],
  ['reranker', 0.91],
  ['replication', 0.89],
  ['multi-agent', 0.89],
  ['tokens/sec', 0.95],
] as const;

type Token = readonly [string, number];

function Row({ items, reverse }: { items: ReadonlyArray<Token>; reverse?: boolean }) {
  const loop = [...items, ...items];
  return (
    <div className="overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
      <div
        className={cx(
          'flex w-max animate-marquee [animation-duration:45s]',
          reverse && '[animation-direction:reverse]'
        )}
      >
        {loop.map(([tok, p], i) => (
          // eslint-disable-next-line react/no-array-index-key
          <span key={`${tok}-${i}`} className="pr-3">
            <span
              className={cx(
                'inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 font-mono text-[12px]',
                i % 3 === 0
                  ? 'border-signal/30 bg-signal/[0.07] text-paper'
                  : 'border-iris/25 bg-iris/[0.07] text-paper-muted'
              )}
            >
              {tok}
              <span className={i % 3 === 0 ? 'text-signal' : 'text-iris'}>{p.toFixed(2)}</span>
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}

/** A two-row ticker of model tokens: pure decoration between sections. */
export default function TokenStream() {
  return (
    <div aria-hidden className="relative space-y-3 border-y border-white/[0.05] bg-ink-950/60 py-5">
      <Row items={ROW_A} />
      <Row items={ROW_B} reverse />
    </div>
  );
}
