'use client';

import dynamic from 'next/dynamic';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import type { BotLine } from '../visuals/KarmaBot';
import { useBotTurn } from '../visuals/botChannel';
import { Reveal, Section, SectionHeading } from '../primitives';
import { GALAXY_LEGEND } from '../visuals/galaxyData';

const NextToken = dynamic(() => import('../visuals/NextToken'), { ssr: false });
const AttentionViz = dynamic(() => import('../visuals/AttentionViz'), { ssr: false });
const EmbeddingGalaxy = dynamic(() => import('../visuals/EmbeddingGalaxy'), { ssr: false });
const FloatingBot = dynamic(() => import('../visuals/FloatingBot'), { ssr: false });

/* KarmaBot explains each demo in plain language. Kept as module constants so
   the arrays are stable (KarmaBot restarts from line 1 when they change). */
const EXPLAIN_TOKENS: BotLine[] = [
  {
    tag: 'next token',
    text: 'Here’s my secret: I don’t plan sentences. I **guess the next word**, one at a time.',
  },
  {
    tag: 'next token',
    text: 'Those bars are **my guesses**. A longer bar means I’m **more confident** that word comes next.',
  },
  {
    tag: 'next token',
    text: 'I usually pick the **top guess**, add it, then guess again. That’s literally how I write.',
  },
  {
    tag: 'next token',
    text: '**Temperature** is how adventurous I am. **0.2** = safe and sensible. **1.5** = chaos. Try it!',
  },
];

const EXPLAIN_ATTENTION: BotLine[] = [
  {
    tag: 'attention',
    text: 'To understand a word, I look at all the other words around it. That’s called **attention**.',
  },
  {
    tag: 'attention',
    text: 'Each line shows how much one word looks at another. **Thicker line = it matters more.**',
  },
  {
    tag: 'attention',
    text: 'Hover **“it”**: I connect it to **“agent”**. That’s how I know what “it” refers to.',
  },
];

const EXPLAIN_EMBEDDINGS: BotLine[] = [
  {
    tag: 'embeddings',
    text: 'I turn every word into a **list of numbers**, like coordinates on a map.',
  },
  {
    tag: 'embeddings',
    text: 'Words with similar meanings end up **close together**: React near Vue, RAG near embeddings.',
  },
  {
    tag: 'embeddings',
    text: 'This is how **AI search** works: find the points closest to your question’s meaning.',
  },
  {
    tag: 'embeddings',
    text: 'And yes, **“bugs”** landed right next to **“agents”**. I’m choosing not to comment.',
  },
];

const EXPLAIN_TOP_ROW: BotLine[] = [...EXPLAIN_TOKENS, ...EXPLAIN_ATTENTION];

type Topic = 'tokens' | 'attention' | 'embeddings';
const BY_TOPIC: Record<Topic, BotLine[]> = {
  tokens: EXPLAIN_TOKENS,
  attention: EXPLAIN_ATTENTION,
  embeddings: EXPLAIN_EMBEDDINGS,
};

function Card({
  n,
  label,
  title,
  caption,
  className,
  children,
}: {
  n: string;
  label: string;
  title: string;
  caption: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div
      className={`aih-glass aih-glass-hover flex flex-col rounded-3xl p-5 md:p-6 ${className ?? ''}`}
    >
      <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-signal">
        {n} · {label}
      </p>
      <h3 className="mt-2 font-display text-[20px] font-semibold tracking-[-0.03em] text-paper">
        {title}
      </h3>
      <p className="mt-1 text-[14px] leading-relaxed text-paper-muted">{caption}</p>
      <div className="mt-5 flex-1">{children}</div>
    </div>
  );
}

/** Three tiny interactive peeks at how an LLM actually works. */
export default function InsideModel() {
  const topRef = useRef<HTMLDivElement>(null);
  const galaxyRef = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState<Topic | null>(null);
  // Which demo block fills more of the screen right now (null = neither is really visible)
  const [onScreen, setOnScreen] = useState<'top' | 'galaxy' | null>(null);
  const [maxShare, setMaxShare] = useState(0);
  // Share the floating guide with other sections: only the one filling the screen gets it
  const botTurn = useBotTurn('inside', maxShare, 0.3);

  useEffect(() => {
    let raf = 0;
    const share = (el: HTMLElement | null) => {
      if (!el) return 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      return Math.max(0, Math.min(r.bottom, vh) - Math.max(r.top, 0)) / vh;
    };
    const measure = () => {
      const top = share(topRef.current);
      const galaxy = share(galaxyRef.current);
      const best = Math.max(top, galaxy);
      setOnScreen(best < 0.3 ? null : top >= galaxy ? 'top' : 'galaxy');
      setMaxShare(Math.round(Math.min(1, top + galaxy) * 20) / 20);
    };
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  // Hovered card wins; otherwise explain whatever fills the screen.
  let lines: BotLine[] | null = null;
  if (hovered) lines = BY_TOPIC[hovered];
  else if (onScreen === 'galaxy') lines = EXPLAIN_EMBEDDINGS;
  else if (onScreen === 'top') lines = EXPLAIN_TOP_ROW;

  const hover = (t: Topic) => ({
    onMouseEnter: () => setHovered(t),
    onMouseLeave: () => setHovered(null),
  });

  return (
    <Section id="inside" labelledBy="inside-title" className="isolate overflow-hidden">
      <FloatingBot
        active={!!lines && (botTurn || !!hovered)}
        id="inside-karmabot"
        lines={lines ?? EXPLAIN_TOP_ROW}
        interval={6000}
        bubbleWidth={320}
      />

      <SectionHeading
        id="inside-title"
        index="03"
        label="inside the model"
        title={
          <>
            Under the hood,
            <br />
            <span className="aih-grad-text">it’s just very confident maths.</span>
          </>
        }
        intro="You don’t need a PhD to understand how an LLM thinks. You need to have watched it think. Go ahead, poke it."
      />

      <div className="mt-12 space-y-4 md:mt-14">
        <div ref={topRef} className="grid gap-4 lg:grid-cols-2">
          <Reveal>
            <div className="h-full" {...hover('tokens')}>
              <Card
                n="01"
                label="next-token prediction"
                title="It writes one token at a time"
                caption="Every word is a bet. Turn the temperature up and watch it bet badly."
                className="h-full min-h-[380px]"
              >
                <NextToken />
              </Card>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="h-full" {...hover('attention')}>
              <Card
                n="02"
                label="attention"
                title="It decides what to look at"
                caption="Each word weighs every other word. That’s how “it” knows it means the agent."
                className="h-full min-h-[380px]"
              >
                <AttentionViz />
              </Card>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.12}>
          <div ref={galaxyRef} {...hover('embeddings')}>
            <Card
              n="03"
              label="embeddings"
              title="Meaning becomes geometry"
              caption="Words with similar meanings live close together in vector space. Notice where “bugs” ended up."
            >
              <div className="relative">
                <EmbeddingGalaxy className="h-[360px] w-full md:h-[420px]" />
                <ul className="pointer-events-none absolute bottom-0 left-0 flex flex-wrap gap-x-4 gap-y-1 font-mono text-[11px] text-paper-muted">
                  {GALAXY_LEGEND.map((c) => (
                    <li key={c.name} className="flex items-center gap-1.5">
                      <span
                        className="h-2 w-2 rounded-full"
                        style={{ background: c.color, boxShadow: `0 0 8px ${c.color}` }}
                      />
                      {c.name}
                    </li>
                  ))}
                </ul>
              </div>
            </Card>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
