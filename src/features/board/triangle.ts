import type { Pt } from './draw';
import type { Shape } from './scene';

/** Vértices ya puestos, y el que se está poniendo (`from` = donde bajó el dedo; null si solo pasa el mouse). */
export type Tri = { pts: Pt[]; from: Pt | null; cur: Pt | null };
export const NO_TRI: Tri = { pts: [], from: null, cur: null };
const same = (a: Pt, b: Pt) => a[0] === b[0] && a[1] === b[1];

/** Al soltar: arrastrar el primer toque deja un lado completo; si no, cada toque deja un vértice. */
export function dropVertex({ pts, from, cur }: Tri): Tri {
  if (!from || !cur) return { pts, from: null, cur: null };
  const next = !pts.length && Math.hypot(cur[0] - from[0], cur[1] - from[1]) > 15 ? [from, cur] : [...pts, cur];
  return { pts: pts.some((p) => same(p, cur)) ? pts : next, from: null, cur: null };
}
/** Los tres vértices de un triángulo ya hecho, con la dirección hacia afuera para que el nombre no tape los lados. */
export function corners(s: Shape): { p: Pt; out: Pt }[] {
  if (s.t !== 'pen') return [];
  const v = [0, 2, 4].map((i): Pt => [s.pts[i], s.pts[i + 1]]);
  const x = (v[0][0] + v[1][0] + v[2][0]) / 3, y = (v[0][1] + v[1][1] + v[2][1]) / 3;
  return v.map((p) => {
    const d = Math.hypot(p[0] - x, p[1] - y) || 1;
    return { p, out: [(p[0] - x) / d, (p[1] - y) / d] };
  });
}
/** El triángulo es un trazo cerrado: goma, mano, respaldo y exportar lo tratan como a los demás. */
export function triShape({ pts, from, cur }: Tri, c: string, w: number): Shape | null {
  const v = pts.length === 3 ? pts : [...pts, ...(!pts.length && from ? [from] : []), ...(cur ? [cur] : [])];
  return v.length ? { t: 'pen', c, w, pts: (v.length === 3 ? [...v, v[0]] : v).flat() } : null;
}
