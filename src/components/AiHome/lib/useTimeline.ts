'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

interface TimelineOptions {
  /** Only advance while true (e.g. while the demo is on screen). */
  active: boolean;
  /** Restart from 0 after `duration`. */
  loop?: boolean;
  /** Tick interval in ms. */
  step?: number;
}

/**
 * A tiny scripted-animation clock. Returns elapsed ms; every demo derives
 * its whole UI from this single number, so frames are pure functions of `t`.
 *
 * With prefers-reduced-motion the clock is pinned to `duration`, i.e. the
 * finished state is shown immediately with no movement.
 */
export function useTimeline(duration: number, { active, loop = true, step = 50 }: TimelineOptions) {
  const reduce = useReducedMotion();
  const [t, setT] = useState(0);
  const tRef = useRef(0);
  const [runId, setRunId] = useState(0);

  useEffect(() => {
    if (reduce || !active) {
      return undefined;
    }
    if (!loop && tRef.current >= duration) {
      return undefined;
    }

    let start = performance.now() - tRef.current;
    const id = window.setInterval(() => {
      let next = performance.now() - start;
      if (next >= duration) {
        if (loop) {
          start = performance.now();
          next = 0;
        } else {
          next = duration;
          window.clearInterval(id);
        }
      }
      tRef.current = next;
      setT(next);
    }, step);

    return () => window.clearInterval(id);
  }, [active, reduce, duration, loop, step, runId]);

  const restart = useCallback(() => {
    tRef.current = 0;
    setT(0);
    setRunId((n) => n + 1);
  }, []);

  return { t: reduce ? duration : t, restart, reduced: !!reduce };
}

/** 0→1 progress of `t` between `from` and `to`. */
export function progress(t: number, from: number, to: number) {
  if (t <= from) {
    return 0;
  }
  if (t >= to) {
    return 1;
  }
  return (t - from) / (to - from);
}
