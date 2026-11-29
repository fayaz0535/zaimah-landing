/**
 * Static node-constellation motif (the brand mark used on the card and banners).
 * Deterministic so server and client render identical markup. Pure SVG, no JS:
 * used as the hero backdrop on phones / reduced-motion, and faintly behind sections.
 */

function mulberry32(seed: number) {
  return () => {
    seed |= 0; seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const W = 1200, H = 600, LINK = 170;
const rand = mulberry32(20261129);
const NODES = Array.from({ length: 42 }, (_, i) => ({
  x: Math.round(rand() * W),
  y: Math.round(rand() * H),
  r: +(1.4 + rand() * 2.6).toFixed(1),
  teal: i % 5 === 0,
}));
const EDGES: { a: number; b: number; o: number }[] = [];
for (let i = 0; i < NODES.length; i++) {
  for (let j = i + 1; j < NODES.length; j++) {
    const dx = NODES[i].x - NODES[j].x, dy = NODES[i].y - NODES[j].y;
    const d = Math.hypot(dx, dy);
    if (d < LINK) EDGES.push({ a: i, b: j, o: +((1 - d / LINK) * 0.5).toFixed(2) });
  }
}

export default function Constellation({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox={`0 0 ${W} ${H}`}
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      focusable="false"
    >
      <g stroke="currentColor" strokeWidth="1" fill="none">
        {EDGES.map((e) => (
          <line key={`${e.a}-${e.b}`} x1={NODES[e.a].x} y1={NODES[e.a].y} x2={NODES[e.b].x} y2={NODES[e.b].y} opacity={e.o} />
        ))}
      </g>
      <g>
        {NODES.map((n, i) => (
          <circle key={i} cx={n.x} cy={n.y} r={n.r} fill={n.teal ? "var(--teal)" : "currentColor"} opacity="0.75" />
        ))}
      </g>
    </svg>
  );
}
