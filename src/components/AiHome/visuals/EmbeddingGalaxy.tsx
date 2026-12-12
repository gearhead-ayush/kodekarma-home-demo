'use client';

import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';
import { seeded } from '../primitives';
import { CLUSTERS } from './galaxyData';

type Vec3 = [number, number, number];

/** The joke: "bugs" lives right next to "agents". */
const PINNED: Record<string, Vec3> = {
  agents: [0.1, -0.85, 0.1],
  bugs: [0.32, -0.76, 0.24],
};

/**
 * Rotating 3D "embedding space": words cluster by meaning. Hover a point to
 * highlight it. Pauses off-screen; static frame for reduced motion.
 */
export default function EmbeddingGalaxy({ className }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return undefined;

    const rand = seeded(7);
    const spread = () => (rand() - 0.5) * 1.9; // wide in x/z
    const thin = () => (rand() - 0.5) * 0.22; // tight in y, so clusters stay in bands
    const points = CLUSTERS.flatMap((c) =>
      c.words.map((word) => ({
        word,
        color: c.color,
        p: (PINNED[word] ?? [
          c.center[0] + spread(),
          c.center[1] + thin(),
          c.center[2] + spread(),
        ]) as Vec3,
        center: c.center,
      }))
    );
    // background "dust": unlabeled points for depth
    const dust = Array.from({ length: 140 }, () => ({
      p: [(rand() - 0.5) * 3.2, (rand() - 0.5) * 2.2, (rand() - 0.5) * 3.2] as Vec3,
    }));

    let w = 0;
    let h = 0;
    let angle = 0.6;
    let raf = 0;
    let visible = true;
    const mouse = { x: -999, y: -999 };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const r = canvas.getBoundingClientRect();
      w = r.width;
      h = r.height;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const project = ([x, y, z]: Vec3) => {
      const cos = Math.cos(angle);
      const sin = Math.sin(angle);
      const rx = x * cos + z * sin;
      const rz = -x * sin + z * cos;
      const tilt = 0.35;
      const ry = y * Math.cos(tilt) - rz * Math.sin(tilt);
      const rz2 = y * Math.sin(tilt) + rz * Math.cos(tilt);
      const f = 3.2;
      const s = f / (f + rz2);
      const R = Math.min(w * 0.3, h * 0.48);
      return { x: w / 2 + rx * R * s, y: h / 2 + ry * R * s, s, z: rz2 };
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);

      dust.forEach((d) => {
        const q = project(d.p);
        ctx.fillStyle = `rgba(180,190,255,${0.08 + 0.12 * q.s})`;
        ctx.beginPath();
        ctx.arc(q.x, q.y, 0.9 * q.s, 0, Math.PI * 2);
        ctx.fill();
      });

      const projected = points
        .map((pt) => ({ ...pt, q: project(pt.p), c: project(pt.center) }))
        .sort((a, b) => b.q.z - a.q.z);

      // spokes to cluster centroid
      projected.forEach(({ q, c, color }) => {
        ctx.strokeStyle = `rgba(${color.join(',')},${0.12 * q.s})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(c.x, c.y);
        ctx.lineTo(q.x, q.y);
        ctx.stroke();
      });

      const hovered = [...projected]
        .reverse()
        .find((pt) => Math.hypot(mouse.x - pt.q.x, mouse.y - pt.q.y) < 16);

      projected.forEach((pt) => {
        const { q, color, word } = pt;
        const isHover = hovered === pt;
        const alpha = Math.max(0.35, Math.min(1, 0.55 + q.s * 0.35));
        ctx.shadowColor = `rgba(${color.join(',')},0.9)`;
        ctx.shadowBlur = isHover ? 22 : 10;
        ctx.fillStyle = `rgba(${color.join(',')},${alpha})`;
        ctx.beginPath();
        ctx.arc(q.x, q.y, (isHover ? 5 : 3) * q.s, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;

        ctx.font = `${isHover ? 600 : 400} ${Math.round((isHover ? 14 : 11) * q.s)}px ui-monospace, monospace`;
        ctx.fillStyle = isHover ? '#F4F6FF' : `rgba(220,225,255,${alpha * 0.85})`;
        ctx.fillText(word, q.x + 7, q.y + 4);
      });
    };

    const loop = () => {
      if (visible) {
        angle += 0.0035;
        draw();
      }
      raf = requestAnimationFrame(loop);
    };

    resize();
    if (reduce) draw();
    else raf = requestAnimationFrame(loop);

    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      mouse.x = e.clientX - r.left;
      mouse.y = e.clientY - r.top;
      if (reduce) draw();
    };
    const onLeave = () => {
      mouse.x = -999;
      mouse.y = -999;
    };
    const ro = new ResizeObserver(() => {
      resize();
      draw();
    });
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    ro.observe(canvas);
    io.observe(canvas);
    canvas.addEventListener('pointermove', onMove);
    canvas.addEventListener('pointerleave', onLeave);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      canvas.removeEventListener('pointermove', onMove);
      canvas.removeEventListener('pointerleave', onLeave);
    };
  }, [reduce]);

  return <canvas ref={ref} aria-hidden className={className} />;
}
