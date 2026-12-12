'use client';

import Link from 'next/link';
import {
  IconArrowUp,
  IconArrowUpRight,
  IconBrandDiscord,
  IconBrandLinkedin,
  IconBrandX,
  IconBrandYoutube,
} from '@tabler/icons-react';
import { LINKS, SOCIAL } from '../data';
import { StatusDot } from '../primitives';

const SOCIAL_ICONS: Record<string, typeof IconBrandX> = {
  Discord: IconBrandDiscord,
  YouTube: IconBrandYoutube,
  LinkedIn: IconBrandLinkedin,
  X: IconBrandX,
};

const COLUMNS = [
  {
    title: 'Learn',
    links: [
      { label: 'AI courses', href: LINKS.courses },
      { label: 'Live sessions', href: '#live' },
      { label: 'The roadmap', href: '#roadmap' },
      { label: 'Skill map', href: '#skills' },
      { label: 'Blog', href: LINKS.blog },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About', href: LINKS.about },
      { label: 'Contact', href: LINKS.contact },
      { label: 'Pricing', href: LINKS.pricing },
    ],
  },
  {
    title: 'Legal',
    links: [
      { label: 'Privacy', href: LINKS.privacy },
      { label: 'Terms', href: LINKS.terms },
      { label: 'Refunds', href: LINKS.refund },
    ],
  },
];

/** Tiny KarmaBot head used as the footer brand mark. */
function BotMark() {
  return (
    <svg aria-hidden width="34" height="34" viewBox="0 0 112 112" fill="none">
      <defs>
        <linearGradient id="ft-head" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#A497FF" />
          <stop offset="100%" stopColor="#2B6CF6" />
        </linearGradient>
      </defs>
      <line
        x1="56"
        y1="22"
        x2="56"
        y2="10"
        stroke="#A497FF"
        strokeWidth="5"
        strokeLinecap="round"
      />
      <circle cx="56" cy="9" r="7" fill="#22D3EE" />
      <rect x="14" y="22" width="84" height="68" rx="24" fill="url(#ft-head)" />
      <rect x="24" y="36" width="64" height="38" rx="16" fill="#0A0C1A" />
      <rect x="38" y="47" width="10" height="16" rx="5" fill="#22D3EE" />
      <rect x="64" y="47" width="10" height="16" rx="5" fill="#22D3EE" />
    </svg>
  );
}

export default function AiFooter() {
  return (
    <footer className="relative isolate overflow-hidden px-4 pt-20 sm:px-6 lg:px-8">
      {/* Glowing top edge */}
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-iris/70 to-transparent"
      />
      <div
        aria-hidden
        className="absolute left-1/2 top-0 -z-10 h-56 w-[70%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(109,91,255,0.35),rgba(34,211,238,0.12)_60%,transparent)] blur-2xl"
      />

      <div className="mx-auto max-w-6xl">
        <div className="grid gap-12 lg:grid-cols-[1.35fr_2fr] lg:gap-16">
          {/* Brand */}
          <div>
            <Link href="/" className="aih-focus inline-flex items-center gap-3 rounded-lg">
              <BotMark />
              <span className="font-display text-[24px] font-semibold tracking-[-0.03em] text-paper">
                KodeKarma<span className="aih-grad-text">.dev</span>
              </span>
            </Link>
            <p className="mt-4 max-w-sm text-[15px] leading-relaxed text-paper-muted">
              Where engineers learn system design and AI engineering, together. No robots were
              harmed in the making of these courses.
            </p>

            <p className="mt-5 inline-flex items-center gap-2 rounded-full border border-signal/20 bg-signal/[0.06] px-3 py-1 font-mono text-[11px] text-paper-muted">
              <StatusDot live /> all systems learning
            </p>

            <ul className="mt-7 flex flex-wrap gap-2.5">
              {SOCIAL.map((s) => {
                const Icon = SOCIAL_ICONS[s.label];
                return (
                  <li key={s.label}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${s.label} (${s.members} followers, opens in a new tab)`}
                      className="aih-focus aih-glass aih-glass-hover group flex items-center gap-2 rounded-full py-2 pl-2.5 pr-3.5"
                    >
                      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-iris/30 to-signal/20 text-paper transition-colors group-hover:text-signal">
                        {Icon && <Icon size={16} stroke={1.8} />}
                      </span>
                      <span className="font-mono text-[11px] text-paper-muted">{s.members}</span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Link columns */}
          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3">
            {COLUMNS.map((col) => (
              <nav key={col.title} aria-label={col.title}>
                <p className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-iris">
                  <span aria-hidden className="h-px w-4 bg-gradient-to-r from-iris to-signal" />
                  {col.title}
                </p>
                <ul className="mt-5 space-y-3">
                  {col.links.map((l) => (
                    <li key={l.label}>
                      <Link
                        href={l.href}
                        className="aih-focus group inline-flex items-center gap-1 rounded text-[15px] text-paper-muted transition-colors hover:text-paper"
                      >
                        <span className="bg-gradient-to-r from-iris to-signal bg-[length:0%_1px] bg-left-bottom bg-no-repeat pb-0.5 transition-[background-size] duration-300 group-hover:bg-[length:100%_1px]">
                          {l.label}
                        </span>
                        <IconArrowUpRight
                          aria-hidden
                          size={14}
                          className="-translate-x-1 opacity-0 transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100 group-hover:text-signal"
                        />
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-16 flex flex-col gap-4 border-t border-white/[0.06] pt-6 font-mono text-[11px] text-paper-faint sm:flex-row sm:items-center sm:justify-between">
          <span>© {new Date().getFullYear()} KodeKarma. All rights reserved.</span>
          <span className="hidden md:inline">
            made by humans · reviewed by agents · shipped by both
          </span>
          <a
            href="#main"
            className="aih-focus group inline-flex items-center gap-2 self-start rounded-full border border-white/10 px-3 py-1.5 text-paper-muted transition-colors hover:border-iris/50 hover:text-paper sm:self-auto"
          >
            back to top
            <IconArrowUp
              aria-hidden
              size={13}
              className="transition-transform group-hover:-translate-y-0.5"
            />
          </a>
        </div>
      </div>

      {/* Giant sign-off wordmark */}
      <div aria-hidden className="pointer-events-none mt-6 select-none overflow-hidden">
        <p className="aih-grad-text -mb-[0.22em] text-center font-display text-[19vw] font-semibold leading-none tracking-[-0.06em] opacity-25 [mask-image:linear-gradient(to_bottom,black_30%,transparent)] lg:text-[17vw]">
          KodeKarma
        </p>
      </div>
    </footer>
  );
}
