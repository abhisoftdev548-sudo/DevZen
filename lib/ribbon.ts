export type Pt = { x: number; y: number };

export type Ribbon = {
  /** SVG path data — a smooth Catmull-Rom curve converted to cubic Béziers. */
  d: string;
  /** Fraction (0–1) of the path length at which each checkpoint sits. */
  fractions: number[];
};

const SAMPLES = 48;

function cubicLength(p0: Pt, c1: Pt, c2: Pt, p3: Pt) {
  let len = 0;
  let prev = p0;
  for (let i = 1; i <= SAMPLES; i++) {
    const t = i / SAMPLES;
    const u = 1 - t;
    const x = u * u * u * p0.x + 3 * u * u * t * c1.x + 3 * u * t * t * c2.x + t * t * t * p3.x;
    const y = u * u * u * p0.y + 3 * u * u * t * c1.y + 3 * u * t * t * c2.y + t * t * t * p3.y;
    len += Math.hypot(x - prev.x, y - prev.y);
    prev = { x, y };
  }
  return len;
}

/**
 * Builds a smooth curve through `points` (first and last are the ribbon's
 * entry/exit, everything in between is a checkpoint). Pure maths — no DOM — so
 * checkpoint positions along the path can be computed on the server and in
 * hidden layouts, where getTotalLength() is unreliable.
 */
export function buildRibbon(points: Pt[]): Ribbon {
  const n = points.length;
  const f = (v: number) => Math.round(v * 10) / 10;
  let d = `M${f(points[0].x)} ${f(points[0].y)}`;
  const cumulative: number[] = [0];

  for (let i = 0; i < n - 1; i++) {
    const p0 = points[i - 1] ?? points[i];
    const p1 = points[i];
    const p2 = points[i + 1];
    const p3 = points[i + 2] ?? points[i + 1];
    const c1 = { x: p1.x + (p2.x - p0.x) / 6, y: p1.y + (p2.y - p0.y) / 6 };
    const c2 = { x: p2.x - (p3.x - p1.x) / 6, y: p2.y - (p3.y - p1.y) / 6 };
    d += ` C${f(c1.x)} ${f(c1.y)} ${f(c2.x)} ${f(c2.y)} ${f(p2.x)} ${f(p2.y)}`;
    cumulative.push(cumulative[i] + cubicLength(p1, c1, c2, p2));
  }

  const total = cumulative[n - 1];
  return { d, fractions: cumulative.slice(1, n - 1).map((c) => c / total) };
}
