'use client';

import { useMemo, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
} from 'framer-motion';
import { Aurora, cx, Section, SectionHeading, seeded } from '../primitives';
import { SKILLS, SKILL_EDGES, TRACKS, type Skill, type SkillId } from '../data';

const W = 1000;
const H = 640;
const byId = Object.fromEntries(SKILLS.map((s) => [s.id, s])) as Record<SkillId, Skill>;

function neighbours(id: SkillId) {
  const set = new Set<SkillId>();
  SKILL_EDGES.forEach(([a, b]) => {
    if (a === id) set.add(b);
    if (b === id) set.add(a);
  });
  return set;
}

/** Embedding-space cloud: scattered points that cluster around each skill as you scroll. */
function useCloud() {
  return useMemo(() => {
    const rand = seeded(42);
    const gauss = () => (rand() + rand() + rand() - 1.5) / 1.5;
    return SKILLS.flatMap((s) =>
      Array.from({ length: 11 }, (_, i) => ({
        key: `${s.id}-${i}`,
        skill: s.id,
        x0: rand() * 100,
        y0: rand() * 100,
        x1: (s.x / W) * 100 + gauss() * 6,
        y1: (s.y / H) * 100 + gauss() * 8,
        r: 2 + Math.round(rand() * 2),
      }))
    );
  }, []);
}

function SkillDetail({ skill }: { skill: Skill }) {
  const tracks = TRACKS.filter((t) => t.skills.includes(skill.id));
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.25 }}
    >
      <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-signal">
        {skill.stack} · {skill.layer}
      </p>
      <h3 className="mt-3 font-display text-[24px] font-semibold leading-tight tracking-[-0.03em] text-paper">
        {skill.label}
      </h3>
      <p className="mt-4 text-[15px] leading-relaxed text-paper-muted">{skill.why}</p>
      <ul className="mt-6 flex flex-wrap gap-2">
        {skill.topics.map((t) => (
          <li key={t} className="aih-chip text-paper">
            {t}
          </li>
        ))}
      </ul>
      {tracks.length > 0 && (
        <p className="mt-6 font-mono text-[11px] text-paper-muted">
          covered in → <span className="text-paper">{tracks.map((t) => t.title).join(' · ')}</span>
        </p>
      )}
    </motion.div>
  );
}

export default function SkillMap() {
  const reduce = useReducedMotion();
  const [active, setActive] = useState<SkillId>('sysdesign');
  const near = useMemo(() => neighbours(active), [active]);
  const cloud = useCloud();
  const mapRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({ target: mapRef, offset: ['start end', 'center 0.55'] });
  useMotionValueEvent(scrollYProgress, 'change', (p) => {
    mapRef.current?.style.setProperty('--p', reduce ? '1' : String(p));
  });

  const activeSkill = byId[active];

  return (
    <Section id="skills" labelledBy="skills-title" className="isolate overflow-hidden">
      <Aurora className="top-1/3" intensity={0.45} />
      <SectionHeading
        id="skills-title"
        index="04"
        label="the skill map"
        title={
          <>
            Two stacks.
            <br />
            <span className="aih-grad-text">One engineer.</span>
          </>
        }
        intro="System design on the left, AI engineering on the right. They meet at the top, in AI system design, where the most interesting work is. Install from the bottom up, no --force required."
      />

      <div className="mt-12 grid gap-8 md:mt-14 lg:grid-cols-[1fr_340px] lg:gap-12">
        {/* Graph (md+) */}
        <div
          ref={mapRef}
          className="aih-glass relative hidden aspect-[1000/640] w-full rounded-3xl md:block"
          style={{ ['--p' as string]: reduce ? 1 : 0 }}
        >
          <div
            aria-hidden
            className="aih-dots-bg absolute inset-0 rounded-3xl opacity-70 [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]"
          />

          {/* Embedding cloud */}
          <div aria-hidden className="absolute inset-0">
            {cloud.map((d) => (
              <span
                key={d.key}
                className={cx(
                  'absolute rounded-full transition-colors duration-300',
                  d.skill === active
                    ? 'bg-signal shadow-[0_0_6px_#22D3EE]'
                    : near.has(d.skill)
                      ? 'bg-iris/60'
                      : 'bg-paper/[0.14]'
                )}
                style={{
                  width: d.r,
                  height: d.r,
                  left: `calc(${d.x0}% + (${d.x1 - d.x0}%) * var(--p))`,
                  top: `calc(${d.y0}% + (${d.y1 - d.y0}%) * var(--p))`,
                }}
              />
            ))}
          </div>

          {/* Edges */}
          <svg
            aria-hidden
            viewBox={`0 0 ${W} ${H}`}
            preserveAspectRatio="none"
            className="absolute inset-0 h-full w-full"
          >
            <defs>
              <linearGradient id="kk-edge" x1="0" y1="1" x2="0" y2="0">
                <stop offset="0%" stopColor="#8B7CFF" />
                <stop offset="100%" stopColor="#22D3EE" />
              </linearGradient>
            </defs>
            {SKILL_EDGES.map(([a, b]) => {
              const lit = a === active || b === active;
              return (
                <line
                  key={`${a}-${b}`}
                  x1={byId[a].x}
                  y1={byId[a].y}
                  x2={byId[b].x}
                  y2={byId[b].y}
                  vectorEffect="non-scaling-stroke"
                  stroke={lit ? 'url(#kk-edge)' : 'rgba(163,171,203,0.14)'}
                  strokeWidth={lit ? 2 : 1}
                  strokeDasharray={lit ? '4 6' : undefined}
                  className={cx(
                    'transition-opacity duration-300',
                    lit && 'animate-dash-flow drop-shadow-[0_0_4px_rgba(34,211,238,0.6)]'
                  )}
                />
              );
            })}
          </svg>

          {/* Stack labels */}
          <span
            aria-hidden
            className="pointer-events-none absolute bottom-3 left-4 font-mono text-[10px] uppercase tracking-[0.2em] text-iris"
          >
            ← system design
          </span>
          <span
            aria-hidden
            className="pointer-events-none absolute bottom-3 right-4 font-mono text-[10px] uppercase tracking-[0.2em] text-signal"
          >
            ai engineering →
          </span>
          <span
            aria-hidden
            className="pointer-events-none absolute left-4 top-3 font-mono text-[10px] uppercase tracking-[0.2em] text-paper-muted"
          >
            ↑ where they meet
          </span>

          {/* Nodes */}
          {SKILLS.map((s, i) => {
            const isActive = s.id === active;
            const isNear = near.has(s.id);
            return (
              <button
                key={s.id}
                type="button"
                aria-pressed={isActive}
                onMouseEnter={() => setActive(s.id)}
                onFocus={() => setActive(s.id)}
                onClick={() => setActive(s.id)}
                className={cx(
                  'aih-focus absolute flex -translate-x-1/2 -translate-y-1/2 items-center gap-2 whitespace-nowrap rounded-full border px-3.5 py-2 text-[13px] backdrop-blur-md transition-all duration-300',
                  isActive
                    ? 'border-signal/70 bg-ink-800/90 text-paper shadow-[0_0_0_4px_rgba(34,211,238,0.1),0_0_30px_-4px_rgba(139,124,255,0.7)]'
                    : isNear
                      ? 'border-iris/50 bg-ink-850/90 text-paper'
                      : 'border-white/10 bg-ink-900/80 text-paper-muted hover:text-paper'
                )}
                style={{ left: `${(s.x / W) * 100}%`, top: `${(s.y / H) * 100}%` }}
              >
                <span
                  className={cx(
                    'font-mono text-[10px]',
                    isActive ? 'text-signal' : 'text-paper-faint'
                  )}
                >
                  {String(i + 1).padStart(2, '0')}
                </span>
                {s.label}
              </button>
            );
          })}
        </div>

        {/* Compact selector (mobile) */}
        <ul className="grid grid-cols-2 gap-2 md:hidden">
          {SKILLS.map((s, i) => {
            const isActive = s.id === active;
            return (
              <li key={s.id}>
                <button
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActive(s.id)}
                  className={cx(
                    'aih-focus flex h-full w-full items-start gap-2 rounded-xl border px-3 py-2.5 text-left text-[13px] leading-snug transition-colors',
                    isActive
                      ? 'border-signal/70 bg-iris/15 text-paper shadow-[0_0_20px_-6px_#8B7CFF]'
                      : near.has(s.id)
                        ? 'border-iris/40 text-paper'
                        : 'border-white/10 text-paper-muted'
                  )}
                >
                  <span
                    className={cx(
                      'font-mono text-[10px]',
                      isActive ? 'text-signal' : 'text-paper-faint'
                    )}
                  >
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  {s.label}
                </button>
              </li>
            );
          })}
        </ul>

        {/* Detail panel */}
        <div
          aria-live="polite"
          className="aih-glass aih-grad-border relative min-h-[320px] rounded-3xl p-6 md:p-8 lg:self-start"
        >
          <AnimatePresence mode="wait">
            <SkillDetail key={activeSkill.id} skill={activeSkill} />
          </AnimatePresence>
        </div>
      </div>
    </Section>
  );
}
