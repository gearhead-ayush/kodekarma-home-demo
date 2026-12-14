'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { cx, Eyebrow, Reveal, Section } from '../primitives';
import { FAQS } from '../data';

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <Section id="faq" labelledBy="faq-title">
      <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <Reveal>
          <Eyebrow index="07">faq</Eyebrow>
          <h2
            id="faq-title"
            className="mt-5 font-display text-[32px] font-semibold leading-[1.08] tracking-[-0.02em] text-paper md:text-[44px]"
          >
            Fair <span className="aih-grad-text">questions.</span>
          </h2>
          <p className="mt-4 max-w-sm text-[15px] leading-relaxed text-paper-muted">
            Still unsure? Ask in the community. Real engineers answer, not a sales bot pretending to
            be one.
          </p>
        </Reveal>

        <Reveal delay={0.05}>
          <ul className="aih-glass divide-y divide-white/[0.06] rounded-3xl px-5 md:px-8">
            {FAQS.map((f, i) => {
              const isOpen = open === i;
              const panelId = `faq-panel-${i}`;
              const btnId = `faq-btn-${i}`;
              return (
                <li key={f.q}>
                  <h3>
                    <button
                      id={btnId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpen(isOpen ? null : i)}
                      className="aih-focus flex w-full items-start font-sans justify-between gap-6 py-5 text-left"
                    >
                      <span className="text-[16px] leading-snug text-paper md:text-[17px]">
                        {f.q}
                      </span>
                      <span
                        aria-hidden
                        className={cx(
                          'mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-iris/30 bg-iris/10 font-mono text-[14px] transition-transform duration-300',
                          isOpen ? 'rotate-45 text-signal' : 'text-iris'
                        )}
                      >
                        +
                      </span>
                    </button>
                  </h3>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={panelId}
                        role="region"
                        aria-labelledby={btnId}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="max-w-2xl pb-6 text-[15px] leading-relaxed text-paper-muted">
                          {f.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              );
            })}
          </ul>
        </Reveal>
      </div>
    </Section>
  );
}
