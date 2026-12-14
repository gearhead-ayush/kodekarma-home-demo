'use client';

import Image from 'next/image';
import { useReducedMotion } from 'framer-motion';
import {
  IconAward,
  IconBrandDiscord,
  IconBrandLinkedin,
  IconBrandX,
  IconBrandYoutube,
  IconBuildingSkyscraper,
  IconCode,
  IconUsers,
} from '@tabler/icons-react';
import CountUp from '../visuals/CountUp';
import { ArrowRight, cx, Reveal, Section, SectionHeading } from '../primitives';
import { SOCIAL, INSTRUCTOR, STATS, TESTIMONIALS, type Testimonial } from '../data';

/** Icons for the 4 stats, in STATS order. */
const STAT_ICONS = [IconUsers, IconCode, IconBuildingSkyscraper, IconAward];

const BRANDS: Record<string, { icon: typeof IconUsers; color: string }> = {
  Discord: { icon: IconBrandDiscord, color: '#5865F2' },
  YouTube: { icon: IconBrandYoutube, color: '#E11D2E' },
  LinkedIn: { icon: IconBrandLinkedin, color: '#0A66C2' },
  X: { icon: IconBrandX, color: '#3A3F55' },
};

/** 1k + 30k + 50k + 2k followers across channels. */
const COMMUNITY_TOTAL = '83k+';

function TestimonialCard({ t }: { t: Testimonial }) {
  return (
    <figure className="aih-glass aih-glass-hover flex h-full w-[340px] shrink-0 flex-col rounded-3xl p-5 md:w-[380px]">
      <figcaption className="flex items-center gap-3">
        <span className="relative h-11 w-11 shrink-0 rounded-full bg-gradient-to-br from-iris to-signal p-[1.5px]">
          <Image
            src={t.avatar}
            alt=""
            width={44}
            height={44}
            className="h-full w-full rounded-full bg-ink-850 object-cover"
          />
        </span>
        <span className="min-w-0">
          <span className="block truncate text-[15px] font-medium text-paper">{t.name}</span>
          <span className="block truncate font-mono text-[11px] text-paper-muted">
            {t.role} <span className="text-signal">@ {t.company}</span>
          </span>
        </span>
      </figcaption>
      <p aria-hidden className="mt-4 text-[12px] tracking-[2px] text-signal">
        ★★★★★
      </p>
      <blockquote className="mt-2 text-[14.5px] leading-relaxed text-paper">“{t.quote}”</blockquote>
    </figure>
  );
}

function MarqueeRow({ items, reverse }: { items: Testimonial[]; reverse?: boolean }) {
  const loop = [...items, ...items];
  return (
    <div className="group relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
      <div
        className={cx(
          'flex w-max animate-marquee group-hover:[animation-play-state:paused]',
          reverse && '[animation-direction:reverse]'
        )}
      >
        {loop.map((t, i) => (
          // eslint-disable-next-line react/no-array-index-key
          <div key={`${t.name}-${i}`} className="pr-4">
            <TestimonialCard t={t} />
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Proof() {
  const reduce = useReducedMotion();
  const rowA = TESTIMONIALS.slice(0, 4);
  const rowB = [...TESTIMONIALS.slice(4), TESTIMONIALS[0]];

  return (
    <Section id="proof" labelledBy="proof-title" className="overflow-hidden">
      <SectionHeading
        id="proof-title"
        index="06"
        label="proof & community"
        title={
          <>
            You won’t be
            <br />
            <span className="aih-grad-text">making this switch alone.</span>
          </>
        }
      />

      {/* Chirag + stats */}
      <Reveal className="mt-12 md:mt-14">
        <div className="grid items-center gap-8 lg:grid-cols-[340px_1fr] lg:gap-12">
          {/* Portrait */}
          <div className="relative mx-auto w-full max-w-[340px]">
            <div
              aria-hidden
              className="absolute -inset-8 -z-10 rounded-full bg-[radial-gradient(closest-side,rgba(109,91,255,0.45),rgba(34,211,238,0.18)_60%,transparent)] blur-2xl"
            />
            <figure className="aih-grad-border relative overflow-hidden rounded-[28px] bg-white">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={INSTRUCTOR.avatar}
                alt={`${INSTRUCTOR.name}, ${INSTRUCTOR.role}`}
                width={680}
                height={828}
                loading="lazy"
                className="block h-auto w-full"
              />
              <div
                aria-hidden
                className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-ink via-ink/70 to-transparent"
              />
              <figcaption className="absolute inset-x-4 bottom-4 flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-ink-850/85 px-4 py-3 backdrop-blur-md">
                <span>
                  <span className="block text-[16px] font-semibold text-paper">{INSTRUCTOR.name}</span>
                  <span className="block font-mono text-[11px] text-paper-muted">{INSTRUCTOR.role}</span>
                </span>
                <span className="font-mono text-[11px] text-signal">{INSTRUCTOR.handle}</span>
              </figcaption>
            </figure>
          </div>

          {/* Who + stats */}
          <div>
            <h3 className="font-display text-[28px] font-semibold leading-[1.15] tracking-[-0.02em] text-paper md:text-[34px]">
              Learn from <span className="aih-grad-text">{INSTRUCTOR.name}.</span>
            </h3>
            <p className="mt-3 text-[16px] leading-relaxed text-paper-muted">
              Engineering Manager at Google. Teaches system design to engineers who want to grow.
            </p>
            <ul className="mt-5 flex flex-wrap gap-2">
              {INSTRUCTOR.tags.map((t) => (
                <li key={t} className="aih-chip text-paper">
                  {t}
                </li>
              ))}
            </ul>

            <dl className="mt-7 grid grid-cols-2 gap-3">
              {STATS.map((st, i) => {
                const Icon = STAT_ICONS[i % STAT_ICONS.length];
                return (
                  <div
                    key={st.label}
                    className="aih-glass aih-glass-hover group relative flex flex-col overflow-hidden rounded-2xl p-5"
                  >
                    <span
                      aria-hidden
                      className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-iris/20 blur-2xl transition-opacity duration-300 group-hover:opacity-100 md:opacity-60"
                    />
                    <span
                      aria-hidden
                      className="order-1 flex h-9 w-9 items-center justify-center rounded-xl border border-iris/30 bg-gradient-to-br from-iris/25 to-signal/15 text-paper"
                    >
                      <Icon size={18} stroke={1.8} />
                    </span>
                    <dt className="order-3 mt-2 text-[13.5px] leading-snug text-paper-muted">{st.label}</dt>
                    <dd className="order-2 mt-4 font-display text-[34px] font-semibold leading-none tracking-[-0.02em] md:text-[42px]">
                      <CountUp value={st.value} className="aih-grad-text" />
                    </dd>
                  </div>
                );
              })}
            </dl>
          </div>
        </div>
      </Reveal>

      {/* Testimonials */}
      <h3 className="sr-only">What learners say</h3>
      {reduce ? (
        <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {TESTIMONIALS.map((t) => (
            <div key={t.name} className="[&>figure]:w-full">
              <TestimonialCard t={t} />
            </div>
          ))}
        </div>
      ) : (
        <>
          {/* Screen readers get one clean list; the duplicated marquee is decorative. */}
          <ul className="sr-only">
            {TESTIMONIALS.map((t) => (
              <li key={t.name}>
                “{t.quote}” — {t.name}, {t.role} at {t.company}
              </li>
            ))}
          </ul>
          <div aria-hidden className="-mx-4 mt-6 space-y-4 sm:-mx-6 lg:-mx-8">
            <MarqueeRow items={rowA} />
            <MarqueeRow items={rowB} reverse />
          </div>
        </>
      )}

      {/* Community */}
      <Reveal className="mt-14">
        <div className="aih-glass aih-grad-border relative isolate overflow-hidden rounded-3xl p-6 md:p-8">
          <div
            aria-hidden
            className="absolute -left-20 top-1/2 -z-10 h-64 w-64 -translate-y-1/2 rounded-full bg-iris/25 blur-3xl"
          />
          <div className="grid items-center gap-8 lg:grid-cols-[0.9fr_1.6fr] lg:gap-10">
            <div>
              <p className="aih-chip uppercase tracking-[0.16em]">
                <span className="h-1.5 w-1.5 rounded-full bg-signal shadow-[0_0_6px_#22D3EE]" /> community
              </p>
              <h3 className="mt-4 font-display text-[28px] font-semibold leading-tight tracking-[-0.02em] text-paper md:text-[32px]">
                Learn in public.
              </h3>
              <p className="mt-2 text-[15px] text-paper-muted">
                <CountUp value={COMMUNITY_TOTAL} className="font-semibold text-paper" /> engineers across
                our channels.
              </p>
            </div>

            <ul className="grid grid-cols-2 gap-3 md:grid-cols-4">
              {SOCIAL.map((soc) => {
                const brand = BRANDS[soc.label];
                const Icon = brand?.icon ?? IconUsers;
                return (
                  <li key={soc.label}>
                    <a
                      href={soc.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="aih-focus group relative flex h-full flex-col rounded-2xl border border-white/[0.08] bg-ink-900/70 p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--brand)] hover:shadow-[0_12px_40px_-16px_var(--brand)]"
                      style={{ ['--brand' as string]: brand?.color ?? '#8B7CFF' }}
                    >
                      <span className="flex items-center justify-between">
                        <span
                          className="flex h-9 w-9 items-center justify-center rounded-xl text-white"
                          style={{ background: brand?.color ?? '#8B7CFF' }}
                        >
                          <Icon size={18} stroke={1.8} aria-hidden />
                        </span>
                        <ArrowRight className="-rotate-45 text-paper-faint transition-colors group-hover:text-paper" />
                      </span>
                      <span className="mt-4 font-display text-[24px] font-semibold leading-none tracking-[-0.02em] text-paper">
                        <CountUp value={soc.members} />
                      </span>
                      <span className="mt-1 text-[13px] text-paper-muted">{soc.label} followers</span>
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
