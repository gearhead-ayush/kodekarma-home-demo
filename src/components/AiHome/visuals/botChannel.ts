'use client';

import { useEffect, useState, type RefObject } from 'react';

/*
 * Several sections can summon the floating KarmaBot guide. This tiny shared
 * store makes sure only one gets it at a time: the section that currently
 * fills the most of the screen (above a threshold).
 */
const shares = new Map<string, number>();
const listeners = new Set<() => void>();
const emit = () => listeners.forEach((l) => l());

/** Fraction (0–1) of the viewport covered by any of the given elements, rounded to 0.05. */
export function useViewportShare(...refs: Array<RefObject<HTMLElement>>) {
  const [share, setShare] = useState(0);

  useEffect(() => {
    let raf = 0;
    const measure = () => {
      const vh = window.innerHeight;
      let covered = 0;
      refs.forEach((ref) => {
        const el = ref.current;
        if (!el) return;
        const r = el.getBoundingClientRect();
        covered += Math.max(0, Math.min(r.bottom, vh) - Math.max(r.top, 0));
      });
      setShare(Math.round(Math.min(1, covered / vh) * 20) / 20);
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
    // refs are stable objects from useRef
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return share;
}

/** True when this section should own the KarmaBot guide right now. */
export function useBotTurn(id: string, share: number, threshold = 0.3) {
  const [, rerender] = useState(0);

  useEffect(() => {
    const l = () => rerender((n) => n + 1);
    listeners.add(l);
    return () => {
      listeners.delete(l);
    };
  }, []);

  useEffect(() => {
    shares.set(id, share);
    emit();
  }, [id, share]);

  useEffect(
    () => () => {
      shares.delete(id);
      emit();
    },
    [id]
  );

  let best = '';
  let max = threshold;
  Array.from(shares.entries()).forEach(([key, s]) => {
    if (s >= max) {
      max = s;
      best = key;
    }
  });
  return best === id;
}
