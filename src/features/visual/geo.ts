// Geometría plana mínima para las figuras arrastrables. Puntos como [x, y] (y crece hacia abajo, como en SVG).
export type P = [number, number];
export interface Circle { c: P; r: number }

export const add = (a: P, b: P): P => [a[0] + b[0], a[1] + b[1]];
export const sub = (a: P, b: P): P => [a[0] - b[0], a[1] - b[1]];
export const mul = (a: P, k: number): P => [a[0] * k, a[1] * k];
export const dot = (a: P, b: P) => a[0] * b[0] + a[1] * b[1];
export const dist = (a: P, b: P) => Math.hypot(a[0] - b[0], a[1] - b[1]);
export const mid = (a: P, b: P): P => mul(add(a, b), 0.5);
/** Reflejo de `p` respecto al punto `m`. */
export const reflect = (p: P, m: P): P => sub(mul(m, 2), p);

/** Pie de la perpendicular desde `p` a la recta AB. */
export function foot(p: P, a: P, b: P): P {
  const d = sub(b, a);
  return add(a, mul(d, dot(sub(p, a), d) / dot(d, d)));
}

/** Circunferencia por tres puntos. */
export function circum(a: P, b: P, c: P): Circle {
  const d = 2 * (a[0] * (b[1] - c[1]) + b[0] * (c[1] - a[1]) + c[0] * (a[1] - b[1]));
  const s = (p: P) => dot(p, p);
  const center: P = [
    (s(a) * (b[1] - c[1]) + s(b) * (c[1] - a[1]) + s(c) * (a[1] - b[1])) / d,
    (s(a) * (c[0] - b[0]) + s(b) * (a[0] - c[0]) + s(c) * (b[0] - a[0])) / d,
  ];
  return { c: center, r: dist(center, a) };
}

/** Ortocentro: H = A + B + C − 2O. */
export const ortho = (a: P, b: P, c: P): P => sub(add(add(a, b), c), mul(circum(a, b, c).c, 2));

/** Promedio con pesos: incentro con (a, b, c); excentro opuesto a A con (−a, b, c). */
const weighted = (pts: P[], w: number[]): P => mul(pts.reduce((s, p, k) => add(s, mul(p, w[k])), [0, 0] as P), 1 / w.reduce((x, y) => x + y));
export const sides = (a: P, b: P, c: P) => [dist(b, c), dist(c, a), dist(a, b)];
export const incenter = (a: P, b: P, c: P) => { const [x, y, z] = sides(a, b, c); return weighted([a, b, c], [x, y, z]); };
export const excenterA = (a: P, b: P, c: P) => { const [x, y, z] = sides(a, b, c); return weighted([a, b, c], [-x, y, z]); };
export const inradius = (a: P, b: P, c: P) => dist(incenter(a, b, c), foot(incenter(a, b, c), b, c));

/** Ángulo ABC en grados (en el vértice B). */
export function angle(a: P, b: P, c: P) {
  const u = sub(a, b), v = sub(c, b);
  return (Math.acos(Math.max(-1, Math.min(1, dot(u, v) / (Math.hypot(...u) * Math.hypot(...v))))) * 180) / Math.PI;
}

/** Segundo corte de la recta que sale de `p` (que está en la circunferencia) con dirección `d`. */
export const secondCut = (o: Circle, p: P, d: P): P => add(p, mul(d, (-2 * dot(sub(p, o.c), d)) / dot(d, d)));

/** Los dos cortes de dos circunferencias (vacío si no se cortan). */
export function cut(o1: Circle, o2: Circle): P[] {
  const d = dist(o1.c, o2.c);
  if (d === 0 || d > o1.r + o2.r || d < Math.abs(o1.r - o2.r)) return [];
  const a = (o1.r ** 2 - o2.r ** 2 + d * d) / (2 * d);
  const h = Math.sqrt(Math.max(0, o1.r ** 2 - a * a));
  const u = mul(sub(o2.c, o1.c), 1 / d);
  const m = add(o1.c, mul(u, a));
  return [add(m, [-u[1] * h, u[0] * h]), add(m, [u[1] * h, -u[0] * h])];
}

/** Largo de la tangente desde `p` a la circunferencia (raíz de la potencia). */
export const tangentLen = (p: P, o: Circle) => Math.sqrt(Math.max(0, dist(p, o.c) ** 2 - o.r ** 2));

/** Punto de tangencia (uno de los dos) desde `p` exterior. */
export function tangentPoint(p: P, o: Circle): P {
  const d = dist(p, o.c), t = tangentLen(p, o);
  return cut(o, { c: p, r: t })[0] ?? (d === 0 ? p : o.c);
}

export const fmt = (x: number, digits = 1) => x.toFixed(digits).replace('.', ',');
export const deg = (x: number) => `${fmt(x)}°`;

export const unit = (a: P): P => mul(a, 1 / Math.hypot(...a));
export const perp = (a: P): P => [-a[1], a[0]];
export const centroid = (a: P, b: P, c: P): P => mul(add(add(a, b), c), 1 / 3);

/** Corte de las rectas AB y CD (NaN si son paralelas). */
export function lineCut(a: P, b: P, c: P, d: P): P {
  const r = sub(b, a), s = sub(d, c), den = r[0] * s[1] - r[1] * s[0];
  return add(a, mul(r, ((c[0] - a[0]) * s[1] - (c[1] - a[1]) * s[0]) / den));
}

/** Ángulo entre las rectas PQ y RS, entre 0° y 90°. */
export function between(p: P, q: P, r: P, s: P) {
  const t = angle(add(p, sub(q, p)), p, add(p, sub(s, r)));
  return Math.min(t, 180 - t);
}

/** Distancia de `p` a la recta AB. */
export const toLine = (p: P, a: P, b: P) => dist(p, foot(p, a, b));
