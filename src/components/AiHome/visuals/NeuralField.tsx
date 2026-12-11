'use client';

import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';

interface Node {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  hue: 0 | 1; // 0 = violet, 1 = cyan
  pulse: number;
}

const COLORS = [
  [139, 124, 255],
  [34, 211, 238],
] as const;

/**
 * Canvas "neural network": drifting nodes that wire themselves together when
 * close, lean toward the cursor, and fire occasional signal pulses along
 * edges. Pauses off-screen; renders one still frame for reduced motion.
 */
export default function NeuralField({
  className,
  density = 1,
}: {
  className?: string;
  /** Multiplier for node count. */
  density?: number;
}) {
  const ref = useRef<HTMLCanvasElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return undefined;

    let w = 0;
    let h = 0;
    let nodes: Node[] = [];
    let raf = 0;
    let visible = true;
    const mouse = { x: -9999, y: -9999 };
    const LINK = 150;

    const build = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.round(Math.min(130, (w * h) / 9000) * density);
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        r: 1.4 + Math.random() * 2,
        hue: Math.random() > 0.55 ? 1 : 0,
        pulse: Math.random(),
      }));
    };

    const draw = (animate: boolean) => {
      ctx.clearRect(0, 0, w, h);

      for (let i = 0; i < nodes.length; i += 1) {
        const n = nodes[i];
        if (animate) {
          // gentle pull toward the cursor
          const dx = mouse.x - n.x;
          const dy = mouse.y - n.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < 200 * 200) {
            n.vx += dx * 0.00004;
            n.vy += dy * 0.00004;
          }
          n.vx *= 0.995;
          n.vy *= 0.995;
          n.x += n.vx;
          n.y += n.vy;
          if (n.x < 0 || n.x > w) n.vx *= -1;
          if (n.y < 0 || n.y > h) n.vy *= -1;
          n.pulse = (n.pulse + 0.004) % 1;
        }
      }

      // edges
      for (let i = 0; i < nodes.length; i += 1) {
        for (let j = i + 1; j < nodes.length; j += 1) {
          const a = nodes[i];
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const d = Math.sqrt(dx * dx + dy * dy);
          if (d < LINK) {
            const alpha = (1 - d / LINK) * 0.6;
            const g = ctx.createLinearGradient(a.x, a.y, b.x, b.y);
            const ca = COLORS[a.hue];
            const cb = COLORS[b.hue];
            g.addColorStop(0, `rgba(${ca[0]},${ca[1]},${ca[2]},${alpha})`);
            g.addColorStop(1, `rgba(${cb[0]},${cb[1]},${cb[2]},${alpha})`);
            ctx.strokeStyle = g;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();

            // signal pulse travelling along the edge
            if (a.pulse < 0.5 && d < LINK * 0.75) {
              const t = a.pulse * 2;
              const px = a.x + (b.x - a.x) * t;
              const py = a.y + (b.y - a.y) * t;
              ctx.fillStyle = `rgba(${cb[0]},${cb[1]},${cb[2]},${alpha * 2.2})`;
              ctx.beginPath();
              ctx.arc(px, py, 1.3, 0, Math.PI * 2);
              ctx.fill();
            }
          }
        }
      }

      // nodes with glow
      for (let i = 0; i < nodes.length; i += 1) {
        const n = nodes[i];
        const c = COLORS[n.hue];
        const near = Math.hypot(mouse.x - n.x, mouse.y - n.y) < 140;
        ctx.shadowColor = `rgba(${c[0]},${c[1]},${c[2]},0.9)`;
        ctx.shadowBlur = near ? 18 : 10;
        ctx.fillStyle = `rgba(${c[0]},${c[1]},${c[2]},${near ? 1 : 0.9})`;
        ctx.beginPath();
        ctx.arc(n.x, n.y, near ? n.r + 1 : n.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.shadowBlur = 0;
    };

    const loop = () => {
      if (visible) draw(true);
      raf = requestAnimationFrame(loop);
    };

    build();
    if (reduce) {
      draw(false);
    } else {
      raf = requestAnimationFrame(loop);
    }

    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    };
    const onLeave = () => {
      mouse.x = -9999;
      mouse.y = -9999;
    };
    const ro = new ResizeObserver(() => {
      build();
      if (reduce) draw(false);
    });
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });

    ro.observe(canvas);
    io.observe(canvas);
    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerleave', onLeave);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerleave', onLeave);
    };
  }, [reduce, density]);

  return <canvas ref={ref} aria-hidden className={className} />;
}
