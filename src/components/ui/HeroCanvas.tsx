"use client";

import { useEffect, useRef } from "react";

type RGB = [number, number, number];
interface Node { x: number; y: number; vx: number; vy: number; r: number; c: RGB; phase: number }

function hexToRgb(hex: string): RGB | null {
  const m = hex.trim().match(/^#?([0-9a-f]{6})$/i);
  if (!m) return null;
  const n = parseInt(m[1], 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

/**
 * Ambient node network behind the hero.
 * - DPR-aware (crisp on retina)
 * - pauses when offscreen or the tab is hidden
 * - renders a single static frame when the user prefers reduced motion
 * - re-reads brand colours when the theme changes
 */
export default function HeroCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let W = 0, H = 0, dpr = 1, t = 0;
    let nodes: Node[] = [];
    let raf = 0;
    let running = false;
    let palette: RGB[] = [[91, 111, 212], [78, 207, 179], [160, 160, 230]];
    let lineRgb: RGB = [140, 135, 220];

    const readPalette = () => {
      const cs = getComputedStyle(document.documentElement);
      const ind = hexToRgb(cs.getPropertyValue("--indigo"));
      const tea = hexToRgb(cs.getPropertyValue("--teal"));
      if (ind && tea) {
        palette = [ind, tea, [Math.round((ind[0] + tea[0]) / 2), Math.round((ind[1] + tea[1]) / 2), Math.round((ind[2] + tea[2]) / 2)]];
        lineRgb = ind;
      }
    };

    const seed = () => {
      const count = W < 640 ? 26 : W < 1100 ? 44 : 64;
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * W,
        y: Math.random() * H,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        r: 1.4 + Math.random() * 2.6,
        c: palette[Math.floor(Math.random() * palette.length)],
        phase: Math.random() * Math.PI * 2,
      }));
    };

    const frame = (animate: boolean) => {
      t += 0.016;
      ctx.clearRect(0, 0, W, H);

      if (animate) {
        for (const n of nodes) {
          n.x += n.vx; n.y += n.vy;
          if (n.x < n.r) { n.x = n.r; n.vx = Math.abs(n.vx); }
          if (n.x > W - n.r) { n.x = W - n.r; n.vx = -Math.abs(n.vx); }
          if (n.y < n.r) { n.y = n.r; n.vy = Math.abs(n.vy); }
          if (n.y > H - n.r) { n.y = H - n.r; n.vy = -Math.abs(n.vy); }
        }
      }

      const LINK = 110;
      ctx.lineWidth = 0.8;
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x;
          const dy = nodes[i].y - nodes[j].y;
          const d2 = dx * dx + dy * dy;
          if (d2 < LINK * LINK) {
            const a = (1 - Math.sqrt(d2) / LINK) * 0.18;
            ctx.strokeStyle = `rgba(${lineRgb[0]},${lineRgb[1]},${lineRgb[2]},${a.toFixed(3)})`;
            ctx.beginPath();
            ctx.moveTo(nodes[i].x, nodes[i].y);
            ctx.lineTo(nodes[j].x, nodes[j].y);
            ctx.stroke();
          }
        }
      }

      for (const n of nodes) {
        const r = n.r * (1 + 0.08 * Math.sin(t * 1.4 + n.phase));
        ctx.fillStyle = `rgba(${n.c[0]},${n.c[1]},${n.c[2]},0.7)`;
        ctx.beginPath();
        ctx.arc(n.x, n.y, r, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = canvas.clientWidth;
      H = canvas.clientHeight;
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      seed();
      if (reduced) frame(false);
    };

    const loop = () => {
      if (!running) return;
      frame(true);
      raf = requestAnimationFrame(loop);
    };
    const start = () => { if (reduced || running) return; running = true; raf = requestAnimationFrame(loop); };
    const stop = () => { running = false; cancelAnimationFrame(raf); };

    readPalette();
    resize();

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const io = new IntersectionObserver(([e]) => (e.isIntersecting && !document.hidden ? start() : stop()), { threshold: 0.05 });
    io.observe(canvas);

    const onVis = () => (document.hidden ? stop() : start());
    document.addEventListener("visibilitychange", onVis);

    const recolor = () => {
      readPalette();
      nodes.forEach((n) => (n.c = palette[Math.floor(Math.random() * palette.length)]));
      if (reduced) frame(false);
    };
    const mo = new MutationObserver(recolor);
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    mq.addEventListener("change", recolor);

    return () => {
      stop(); ro.disconnect(); io.disconnect(); mo.disconnect();
      mq.removeEventListener("change", recolor);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  return (
    <div className="hero__canvas" aria-hidden="true">
      <canvas ref={ref} style={{ width: "100%", height: "100%" }} />
    </div>
  );
}
