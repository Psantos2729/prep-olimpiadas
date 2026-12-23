import type { Pt } from './draw';
import type { Shape } from './scene';

/** Una figura ya calculada: su contorno, su circunferencia (centro, punto por donde pasa) y si el centro lleva nombre. */
interface Built { poly: Pt[]; circle?: [Pt, Pt]; center?: Pt }
export interface Figure { id: string; name: string; how: string; taps: number; sample: Pt[]; make: (v: Pt[]) => Built }
export interface Named { p: Pt; label: string; out?: Pt }

const add = (a: Pt, b: Pt, k = 1): Pt => [a[0] + b[0] * k, a[1] + b[1] * k];
const sub = (a: Pt, b: Pt): Pt => [a[0] - b[0], a[1] - b[1]];
const len = (a: Pt) => Math.hypot(a[0], a[1]) || 1;
const unit = (a: Pt): Pt => [a[0] / len(a), a[1] / len(a)];
const up = ([x, y]: Pt): Pt => [y, -x]; // perpendicular: hacia arriba si el lado va de izquierda a derecha
const mid = (a: Pt, b: Pt): Pt => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
/** Parte de `v` que va en la dirección `d`. */
const along = (v: Pt, d: Pt): Pt => {
  const u = unit(d), k = v[0] * u[0] + v[1] * u[1];
  return [u[0] * k, u[1] * k];
};
const regular = (n: number) => ([a, b]: Pt[]): Built => {
  const poly = [a, b], t = (2 * Math.PI) / n;
  let e = sub(b, a);
  while (poly.length < n) {
    e = [e[0] * Math.cos(t) + e[1] * Math.sin(t), e[1] * Math.cos(t) - e[0] * Math.sin(t)];
    poly.push(add(poly[poly.length - 1], e));
  }
  return { poly };
};
function circum(v: Pt[]): Built {
  const [a, b, c] = v, p = sub(b, a), q = sub(c, a), d = 2 * (p[0] * q[1] - p[1] * q[0]);
  if (Math.abs(d) < 1) return { poly: v }; // tres puntos en línea: no hay circunferencia
  const pp = p[0] ** 2 + p[1] ** 2, qq = q[0] ** 2 + q[1] ** 2;
  const o = add(a, [(q[1] * pp - p[1] * qq) / d, (p[0] * qq - q[0] * pp) / d]);
  return { poly: v, circle: [o, a], center: o };
}
function incircle(v: Pt[]): Built {
  const [a, b, c] = v, la = len(sub(b, c)), lb = len(sub(c, a)), lc = len(sub(a, b)), s = la + lb + lc;
  const p = sub(b, a), q = sub(c, a), r = Math.abs(p[0] * q[1] - p[1] * q[0]) / s;
  if (r < 0.5) return { poly: v };
  const i: Pt = [(la * a[0] + lb * b[0] + lc * c[0]) / s, (la * a[1] + lb * b[1] + lc * c[1]) / s];
  return { poly: v, circle: [i, add(i, [r, 0])], center: i };
}

const SIDE = 'Arrastra un lado (o toca sus dos extremos)';
const TRI: Pt[] = [[3, 20], [21, 20], [9, 4]];
/** La biblioteca. El triángulo (la primera) va en la barra; las demás, en el menú «Figuras». `sample` dibuja su icono. */
export const FIGURES: Figure[] = [
  { id: 'triangulo', name: 'Triángulo', how: 'Toca los tres vértices, o arrastra un lado y toca el tercero.', taps: 3, sample: [[3, 20], [21, 20], [12, 4]], make: (v) => ({ poly: v }) },
  { id: 'equilatero', name: 'Equilátero', how: `${SIDE}: el tercer vértice sale solo.`, taps: 2, sample: [[3, 20], [21, 20]], make: regular(3) },
  { id: 'isosceles', name: 'Isósceles', how: `${SIDE} para la base y toca la altura.`, taps: 3, sample: [[6, 21], [18, 21], [12, 3]],
    make: ([a, b, c]) => ({ poly: [a, b, add(mid(a, b), along(sub(c, mid(a, b)), up(sub(b, a))))] }) },
  { id: 'trirect', name: 'Triángulo rectángulo', how: `${SIDE} para un cateto y toca el largo del otro. El ángulo recto queda en el primer vértice.`, taps: 3, sample: [[4, 20], [21, 20], [4, 5]],
    make: ([a, b, c]) => ({ poly: [a, b, add(a, along(sub(c, a), up(sub(b, a))))] }) },
  { id: 'cuadrado', name: 'Cuadrado', how: `${SIDE}: lo demás sale solo.`, taps: 2, sample: [[4, 20], [20, 20]], make: regular(4) },
  { id: 'rectangulo', name: 'Rectángulo', how: `${SIDE} y toca la altura.`, taps: 3, sample: [[2, 18], [22, 18], [22, 6]],
    make: ([a, b, c]) => {
      const h = along(sub(c, b), up(sub(b, a)));
      return { poly: [a, b, add(b, h), add(a, h)] };
    } },
  { id: 'rombo', name: 'Rombo', how: `${SIDE} y toca hacia dónde se inclina.`, taps: 3, sample: [[2, 19], [15, 19], [22, 8]],
    make: ([a, b, c]) => {
      const e = add([0, 0], unit(sub(c, b)), len(sub(b, a)));
      return { poly: [a, b, add(b, e), add(a, e)] };
    } },
  { id: 'paralelogramo', name: 'Paralelogramo', how: `${SIDE} y toca el tercer vértice.`, taps: 3, sample: [[2, 18], [16, 18], [22, 6]],
    make: ([a, b, c]) => ({ poly: [a, b, c, add(a, sub(c, b))] }) },
  { id: 'trapecio', name: 'Trapecio isósceles', how: `${SIDE} para la base y toca el tercer vértice.`, taps: 3, sample: [[2, 18], [22, 18], [17, 6]],
    make: ([a, b, c]) => ({ poly: [a, b, c, add(c, along(sub(c, mid(a, b)), sub(b, a)), -2)] }) },
  { id: 'cuadrilatero', name: 'Cuadrilátero', how: 'Toca los cuatro vértices en orden.', taps: 4, sample: [[3, 19], [21, 17], [17, 5], [6, 8]], make: (v) => ({ poly: v }) },
  { id: 'pentagono', name: 'Pentágono regular', how: `${SIDE}: lo demás sale solo.`, taps: 2, sample: [[7, 21], [17, 21]], make: regular(5) },
  { id: 'hexagono', name: 'Hexágono regular', how: `${SIDE}: lo demás sale solo.`, taps: 2, sample: [[7, 21], [17, 21]], make: regular(6) },
  { id: 'circunferencia', name: 'Circunferencia', how: 'Pon la punta en el centro y arrastra hasta el radio.', taps: 2, sample: [[12, 12], [21, 12]],
    make: ([o, p]) => ({ poly: [], circle: [o, p], center: o }) },
  { id: 'circunscrita', name: 'Triángulo y circunscrita', how: 'Toca los tres vértices. También pide el nombre del centro.', taps: 3, sample: [[4, 16], [20, 16], [9, 3.5]], make: circum },
  { id: 'inscrita', name: 'Triángulo e inscrita', how: 'Toca los tres vértices. También pide el nombre del centro.', taps: 3, sample: TRI, make: incircle },
];

/** Vértices ya puestos, y el que se está poniendo (`from` = donde bajó el dedo; null si solo pasa el mouse). */
export type Placing = { pts: Pt[]; from: Pt | null; cur: Pt | null };
export const NOTHING: Placing = { pts: [], from: null, cur: null };
const same = (a: Pt, b: Pt) => a[0] === b[0] && a[1] === b[1];

/** Al soltar: arrastrar el primer toque deja un lado completo; si no, cada toque deja un vértice. */
export function dropVertex({ pts, from, cur }: Placing): Placing {
  if (!from || !cur) return { pts, from: null, cur: null };
  const next = !pts.length && len(sub(cur, from)) > 15 ? [from, cur] : [...pts, cur];
  return { pts: pts.some((p) => same(p, cur)) ? pts : next, from: null, cur: null };
}

const tidy = ([x, y]: Pt): Pt => [Math.round(x * 100) / 100, Math.round(y * 100) / 100]; // sin colas de decimales: sigue pegado a la cuadrícula
/** Los trazos de la figura (o lo que va de ella) y los puntos que piden nombre, con su dirección hacia afuera. */
export function build(f: Figure, { pts, from, cur }: Placing, c: string, w: number): { shapes: Shape[]; names: Named[]; done: boolean } {
  const v = [...pts, ...(!pts.length && from ? [from] : []), ...(cur ? [cur] : [])].slice(0, f.taps);
  if (v.length < f.taps) return { shapes: v.length ? [{ t: 'pen', c, w, pts: v.flat() }] : [], names: [], done: false };
  const { poly: raw, circle, center } = f.make(v), poly = raw.map(tidy);
  const shapes: Shape[] = [];
  if (poly.length) shapes.push({ t: 'pen', c, w, pts: [...poly, poly[0]].flat() });
  if (circle) shapes.push({ t: 'circle', c, w, a: tidy(circle[0]), b: tidy(circle[1]) });
  const g = poly.reduce((s, p) => add(s, p, 1 / poly.length), [0, 0] as Pt);
  const names: Named[] = poly.map((p, i) => ({ p, out: unit(sub(p, g)), label: `Vértice ${i + 1}/${poly.length}` }));
  if (center) names.push({ p: tidy(center), label: 'Centro' });
  return { shapes, names, done: pts.length >= f.taps };
}

/** El dibujo del botón (viewBox 24), sacado de la misma figura. */
export function iconOf(f: Figure): string {
  const { poly, circle } = f.make(f.sample);
  const line = poly.length ? `M${poly.map((p) => tidy(p).join(' ')).join('L')}z` : '';
  if (!circle) return line;
  const [o, b] = circle, r = Math.round(len(sub(b, o)) * 100) / 100, [x, y] = tidy(o);
  return `${line}M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0`;
}
