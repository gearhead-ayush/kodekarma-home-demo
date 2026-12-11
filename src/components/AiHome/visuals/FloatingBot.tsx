'use client';

import dynamic from 'next/dynamic';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import type { BotLine } from './KarmaBot';

const KarmaBot = dynamic(() => import('./KarmaBot'), { ssr: false });

/**
 * KarmaBot as an on-screen guide: drops in from the top when `active`
 * becomes true, lands bottom-right, talks, and jumps back out when inactive.
 * Hidden on small screens so it never covers content.
 */
export default function FloatingBot({
  active,
  id,
  lines,
  interval,
  bubbleWidth,
}: {
  active: boolean;
  /** Unique key so separate guides animate independently. */
  id: string;
  lines: BotLine[];
  interval?: number;
  bubbleWidth?: number;
}) {
  const reduce = useReducedMotion();
  return (
    <AnimatePresence>
      {active && (
        <motion.div
          key={id}
          className="pointer-events-none fixed bottom-6 right-6 z-50 hidden md:block"
          initial={reduce ? { opacity: 0 } : { y: '-110vh', rotate: -25 }}
          animate={reduce ? { opacity: 1 } : { y: 0, rotate: 0 }}
          exit={
            reduce
              ? { opacity: 0 }
              : { y: '-110vh', rotate: 15, transition: { duration: 0.55, ease: 'easeIn' } }
          }
          transition={{ type: 'spring', stiffness: 130, damping: 10, mass: 0.9 }}
        >
          <KarmaBot size={104} lines={lines} interval={interval} bubbleWidth={bubbleWidth} />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
