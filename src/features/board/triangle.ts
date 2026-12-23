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
/** El triángulo es un trazo cerrado: goma, mano, respaldo y exportar lo tratan como a los demás. */
export function triShape({ pts, from, cur }: Tri, c: string, w: number): Shape | null {
  const v = pts.length === 3 ? pts : [...pts, ...(!pts.length && from ? [from] : []), ...(cur ? [cur] : [])];
  return v.length ? { t: 'pen', c, w, pts: (v.length === 3 ? [...v, v[0]] : v).flat() } : null;
}
