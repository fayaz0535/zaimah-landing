"use client";

import { useEffect, useRef } from "react";

type RGB = [number, number, number];
interface Node { x: number; y: number; vx: number; vy: number; r: number; c: RGB; phase: number }

const FALLBACK: { indigo: RGB; teal: RGB } = { indigo: [91, 91, 246], teal: [0, 201, 167] };
const FPS_INTERVAL = 1000 / 30;
const LINK = 110;
const ALPHA_BUCKETS = 6;

function parseRgb(v: string): RGB | null {
  const m = v.match(/rgba?\(\s*(\d+)[,\s]+(\d+)[,\s]+(\d+)/);
  return m ? [+m[1], +m[2], +m[3]] : null;
}

/**
 * Animated node network for the hero (desktop, motion-permitting only; the
 * parent decides). Brand colours are read from the resolved CSS of the host
 * element so light-dark() tokens work. Starts after the browser is idle so it
 * never competes with hydration, runs at 30fps, batches strokes per alpha
 * bucket, pauses offscreen and in background tabs, and is DPR-aware.
 */
export default function HeroCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const host = canvas?.parentElement;
    if (!canvas || !host) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let W = 0, H = 0, t = 0, last = 0, raf = 0;
    let running = false, disposed = false;
    let nodes: Node[] = [];
    let indigo = FALLBACK.indigo, teal = FALLBACK.teal, mid: RGB = [45, 146, 206];

    const readPalette = () => {
      const cs = getComputedStyle(host);
      indigo = parseRgb(cs.color) ?? FALLBACK.indigo;
      teal = parseRgb(cs.outlineColor) ?? FALLBACK.teal;
      mid = [0, 1, 2].map((i) => Math.round((indigo[i] + teal[i]) / 2)) as RGB;
      nodes.forEach((n, i) => (n.c = i % 3 === 0 ? teal : i % 3 === 1 ? mid : indigo));
    };

    const seed = () => {
      const count = W < 1100 ? 44 : 60;
      nodes = Array.from({ length: count }, (_, i) => ({
        x: Math.random() * W, y: Math.random() * H,
        vx: (Math.random() - 0.5) * 0.35, vy: (Math.random() - 0.5) * 0.35,
        r: 1.4 + Math.random() * 2.6,
        c: i % 3 === 0 ? teal : i % 3 === 1 ? mid : indigo,
        phase: Math.random() * Math.PI * 2,
      }));
    };

    const frame = (now: number) => {
      t += 0.033;
      ctx.clearRect(0, 0, W, H);
      for (const n of nodes) {
        n.x += n.vx; n.y += n.vy;
        if (n.x < n.r) { n.x = n.r; n.vx = Math.abs(n.vx); } else if (n.x > W - n.r) { n.x = W - n.r; n.vx = -Math.abs(n.vx); }
        if (n.y < n.r) { n.y = n.r; n.vy = Math.abs(n.vy); } else if (n.y > H - n.r) { n.y = H - n.r; n.vy = -Math.abs(n.vy); }
      }
      // Links, batched into a handful of alpha buckets so we stroke ~6 paths, not ~600
      const buckets: Array<Array<[Node, Node]>> = Array.from({ length: ALPHA_BUCKETS }, () => []);
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x, dy = nodes[i].y - nodes[j].y;
          const d2 = dx * dx + dy * dy;
          if (d2 < LINK * LINK) {
            const k = Math.min(ALPHA_BUCKETS - 1, Math.floor((1 - Math.sqrt(d2) / LINK) * ALPHA_BUCKETS));
            buckets[k].push([nodes[i], nodes[j]]);
          }
        }
      }
      ctx.lineWidth = 0.8;
      buckets.forEach((seg, k) => {
        if (!seg.length) return;
        ctx.strokeStyle = `rgba(${indigo[0]},${indigo[1]},${indigo[2]},${(((k + 0.5) / ALPHA_BUCKETS) * 0.2).toFixed(3)})`;
        ctx.beginPath();
        for (const [a, b] of seg) { ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); }
        ctx.stroke();
      });
      for (const n of nodes) {
        const r = n.r * (1 + 0.08 * Math.sin(t * 1.4 + n.phase));
        ctx.fillStyle = `rgba(${n.c[0]},${n.c[1]},${n.c[2]},0.72)`;
        ctx.beginPath(); ctx.arc(n.x, n.y, r, 0, Math.PI * 2); ctx.fill();
      }
      last = now;
    };

    const loop = (now: number) => {
      if (!running) return;
      if (now - last >= FPS_INTERVAL) frame(now);
      raf = requestAnimationFrame(loop);
    };
    const start = () => { if (running || disposed) return; running = true; raf = requestAnimationFrame(loop); };
    const stop = () => { running = false; cancelAnimationFrame(raf); };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = host.clientWidth; H = host.clientHeight;
      canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      seed();
    };

    let ro: ResizeObserver | undefined, io: IntersectionObserver | undefined, mo: MutationObserver | undefined;
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const onVis = () => (document.hidden ? stop() : start());

    const begin = () => {
      if (disposed) return;
      readPalette();
      resize();
      host.classList.add("is-live");
      ro = new ResizeObserver(resize); ro.observe(host);
      io = new IntersectionObserver(([e]) => (e.isIntersecting && !document.hidden ? start() : stop()), { threshold: 0.05 });
      io.observe(host);
      document.addEventListener("visibilitychange", onVis);
      mo = new MutationObserver(readPalette);
      mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
      mq.addEventListener("change", readPalette);
    };

    // Defer until the main thread is idle so hydration finishes first
    const hasIdle = typeof window.requestIdleCallback === "function";
    const idle = hasIdle ? window.requestIdleCallback(begin, { timeout: 2000 }) : window.setTimeout(begin, 600);

    return () => {
      disposed = true; stop();
      if (hasIdle) window.cancelIdleCallback(idle); else window.clearTimeout(idle);
      ro?.disconnect(); io?.disconnect(); mo?.disconnect();
      mq.removeEventListener("change", readPalette);
      document.removeEventListener("visibilitychange", onVis);
      host.classList.remove("is-live");
    };
  }, []);

  return <canvas ref={ref} />;
}
