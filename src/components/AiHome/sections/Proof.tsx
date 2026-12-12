'use client';

import Image from 'next/image';
import { useReducedMotion } from 'framer-motion';
import { ArrowRight, cx, Reveal, Section, SectionHeading } from '../primitives';
import { SOCIAL, STATS, TESTIMONIALS, type Testimonial } from '../data';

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
    <Section id="proof" labelledBy="proof-title">
      <SectionHeading
        id="proof-title"
        index="08"
        label="proof & community"
        title={
          <>
            You won’t be
            <br />
            <span className="aih-grad-text">making this switch alone.</span>
          </>
        }
        intro="Join the engineers quietly upgrading themselves instead of doom-scrolling “AI will replace devs” threads. Good company, better snacks."
      />

      {/* Stats */}
      <Reveal className="mt-12 md:mt-14">
        <dl className="aih-glass grid grid-cols-2 overflow-hidden rounded-3xl lg:grid-cols-4">
          {STATS.map((s, i) => (
            <div
              key={s.label}
              className={`flex flex-col p-5 md:p-6 ${i % 2 === 0 ? 'border-r' : ''} ${i < 2 ? 'border-b lg:border-b-0' : ''} border-white/[0.06] lg:border-r lg:last:border-r-0`}
            >
              <dt className="order-2 mt-3 text-[14px] leading-snug text-paper-muted">{s.label}</dt>
              <dd className="aih-grad-text font-display text-[34px] font-semibold leading-none tracking-[-0.04em] md:text-[44px]">
                {s.value}
              </dd>
            </div>
          ))}
        </dl>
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
      <Reveal className="mt-14 grid gap-8 lg:grid-cols-[0.9fr_1.4fr] lg:items-center lg:gap-14">
        <div>
          <h3 className="font-display text-[24px] font-semibold leading-tight tracking-[-0.03em] text-paper">
            Learn in public.
          </h3>
          <p className="mt-3 text-[15px] leading-relaxed text-paper-muted">
            Share what you build, get unstuck, and find people to argue about vector databases with.
          </p>
        </div>
        <ul className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {SOCIAL.map((s) => (
            <li key={s.label}>
              <a
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="aih-focus aih-glass aih-glass-hover group flex h-full flex-col justify-between rounded-2xl p-4"
              >
                <span className="flex items-center justify-between text-[15px] text-paper">
                  {s.label}
                  <ArrowRight className="-rotate-45 text-paper-faint transition-colors group-hover:text-signal" />
                </span>
                <span className="mt-6 font-mono text-[11px] text-paper-muted">
                  <span className="aih-grad-text text-[15px] font-semibold">{s.members}</span>{' '}
                  followers
                </span>
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
          ))}
        </ul>
      </Reveal>
    </Section>
  );
}
