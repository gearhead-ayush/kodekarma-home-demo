'use client';

import { useEffect, useState } from 'react';

const SITE = 'https://www.kodekarma.dev';

const NAV = [
  { label: 'Courses', href: `${SITE}/frontend/courses` },
  { label: 'Live Sessions', href: `${SITE}/frontend/courses` },
  { label: 'Roadmap', href: '#journey' },
  { label: 'Blog', href: `${SITE}/frontend/blogs` },
  { label: 'Pricing', href: `${SITE}/pricing` },
];

/**
 * Static stand-in for the real site header (which needs auth + Mantine).
 * Visually matches the redesigned nav; links point at the live site.
 */
export default function DemoHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-[1000] w-full border-b backdrop-blur-xl transition-colors ${
        scrolled ? 'border-iris/15 bg-ink/90' : 'border-white/[0.05] bg-ink/70'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1400px] items-center justify-between px-6">
        <div className="flex items-center gap-10">
          <a
            href="#main"
            className="bg-gradient-to-r from-[#60A5FA] to-[#A78BFA] bg-clip-text font-sans text-[18px] font-extrabold tracking-[-0.02em] text-transparent"
          >
            KodeKarma.dev
          </a>
          <nav aria-label="Main" className="hidden items-center gap-8 md:flex">
            {NAV.map((n) => (
              <a key={n.label} href={n.href} className="font-sans text-[14.5px] text-paper-muted transition-colors hover:text-paper">
                {n.label}
              </a>
            ))}
          </nav>
        </div>
        <div className="flex items-center gap-3">
          <a
            href={SITE}
            className="rounded-full bg-gradient-to-r from-[#6D5BFF] to-[#22D3EE] px-5 py-2 font-sans text-[14px] font-semibold text-white"
          >
            Log in
          </a>
          <button
            type="button"
            aria-label="Menu"
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
            className="flex h-9 w-9 flex-col items-center justify-center gap-1.5 rounded-md border border-white/10 md:hidden"
          >
            <span className="h-px w-4 bg-paper" />
            <span className="h-px w-4 bg-paper" />
            <span className="h-px w-4 bg-paper" />
          </button>
        </div>
      </div>
      {open && (
        <nav aria-label="Mobile" className="border-t border-white/[0.06] px-6 py-3 md:hidden">
          {NAV.map((n) => (
            <a
              key={n.label}
              href={n.href}
              onClick={() => setOpen(false)}
              className="block py-2.5 font-sans text-[15px] text-paper-muted"
            >
              {n.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
