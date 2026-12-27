// Growth rings: every ring shares the same uneven outline, the way real timber grows.
const WAVES: [frequency: number, phase: number, amount: number][] = [
  [2, 0.6, 0.016],
  [3, 2.2, 0.013],
  [5, 1.1, 0.006],
  [8, 4.4, 0.0025],
];

const outline = (angle: number) =>
  WAVES.reduce((sum, [f, p, a]) => sum + a * Math.cos(f * angle + p), 0);

function pointAt(radius: number, angle: number, strength: number): [number, number] {
  const r = radius * (1 + strength * outline(angle));
  return [r * Math.cos(angle), r * Math.sin(angle)];
}

/** Smooth closed SVG path for one ring, centred on 0,0. `turn` (0 to 1) moves the starting point. */
export function ringPath(radius: number, strength = 1, turn = 0, steps = 40) {
  const pts = Array.from({ length: steps }, (_, i) =>
    pointAt(radius, (i / steps + turn) * Math.PI * 2 - Math.PI / 2, strength),
  );
  const at = (i: number) => pts[(i + steps) % steps];
  const f = (n: number) => n.toFixed(2);
  let d = `M${f(pts[0][0])} ${f(pts[0][1])}`;
  for (let i = 0; i < steps; i++) {
    const [p0, p1, p2, p3] = [at(i - 1), at(i), at(i + 1), at(i + 2)];
    d += `C${f(p1[0] + (p2[0] - p0[0]) / 6)} ${f(p1[1] + (p2[1] - p0[1]) / 6)} ${f(
      p2[0] - (p3[0] - p1[0]) / 6,
    )} ${f(p2[1] - (p3[1] - p1[1]) / 6)} ${f(p2[0])} ${f(p2[1])}`;
  }
  return `${d}Z`;
}

/** CSS clip-path that cuts a photo to the same outline, like a slice of a log. */
export function slicePolygon(radius = 48, steps = 180) {
  const pts = Array.from({ length: steps }, (_, i) => {
    const [x, y] = pointAt(radius, (i / steps) * Math.PI * 2, 1);
    return `${(50 + x).toFixed(2)}% ${(50 + y).toFixed(2)}%`;
  });
  return `polygon(${pts.join(",")})`;
}

/** Ring radii with uneven spacing: wide in good years, narrow in dry ones. */
export function ringRadii(from: number, to: number, seed = 7) {
  const radii: number[] = [];
  let r = from;
  let s = seed;
  while (r < to) {
    radii.push(r);
    s = (s * 16807) % 2147483647;
    r += 1.3 + ((s % 1000) / 1000) * 3.1 + radii.length * 0.05;
  }
  return radii;
}
