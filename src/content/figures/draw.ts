// Diagramas sencillos de las lecciones: cada función devuelve un pedazo de SVG. Caja de 100 de ancho, y crece hacia abajo.
import { add, dist, mid, mul, perp, sub, unit, type P } from '@/features/visual/geo';

export type Tone = 'base' | 'amber' | 'green' | 'red' | 'muted';
const n = (x: number) => +x.toFixed(2);
const at = (p: P) => `${n(p[0])} ${n(p[1])}`;
const path = (d: string, tone: Tone, extra = '') => `<path class="fg-${tone} ${extra}" d="${d}"/>`;

export const seg = (a: P, b: P, tone: Tone = 'base') => path(`M${at(a)}L${at(b)}`, tone);
export const dash = (a: P, b: P, tone: Tone = 'muted') => path(`M${at(a)}L${at(b)}`, tone, 'fg-dash');
/** Recta que pasa por A y B: se alarga `k` a cada lado. */
export const line = (a: P, b: P, tone: Tone = 'base', k = 8) => {
  const u = mul(unit(sub(b, a)), k);
  return seg(sub(a, u), add(b, u), tone);
};
export const arrow = (a: P, b: P, tone: Tone = 'amber') => {
  const u = unit(sub(b, a)), back = sub(b, mul(u, 3.5)), w = mul(perp(u), 1.8);
  return seg(a, back, tone) + path(`M${at(b)}L${at(add(back, w))}L${at(sub(back, w))}Z`, tone, 'fg-solid');
};
export const poly = (pts: P[], tone: Tone = 'base') => path(`M${pts.map(at).join('L')}Z`, tone);
export const fill = (pts: P[], tone: Tone = 'amber') => path(`M${pts.map(at).join('L')}Z`, tone, 'fg-area');
export const curve = (pts: P[], tone: Tone = 'base') => path(`M${pts.map(at).join('L')}`, tone);
export const circle = (c: P, r: number, tone: Tone = 'base', extra = '') =>
  `<circle class="fg-${tone} ${extra}" cx="${n(c[0])}" cy="${n(c[1])}" r="${n(r)}"/>`;
export const disk = (c: P, r: number, tone: Tone = 'amber') => circle(c, r, tone, 'fg-area');

/** Punto a `deg` grados (0 = derecha, sentido antihorario, como en clase) y distancia `r` de `c`. */
export const polar = (c: P, r: number, deg: number): P => [c[0] + r * Math.cos((deg * Math.PI) / 180), c[1] - r * Math.sin((deg * Math.PI) / 180)];
/** Arco de `from` a `to` grados, antihorario. `wedge` rellena el sector. */
export const arc = (c: P, r: number, from: number, to: number, tone: Tone = 'amber', wedge = false) => {
  const d = `${at(polar(c, r, from))}A${n(r)} ${n(r)} 0 ${to - from > 180 ? 1 : 0} 0 ${at(polar(c, r, to))}`;
  return wedge ? path(`M${at(c)}L${d}Z`, tone, 'fg-area') : path(`M${d}`, tone);
};
const degOf = (c: P, p: P) => (Math.atan2(c[1] - p[1], p[0] - c[0]) * 180) / Math.PI;

/** Ángulo (menor de 180°) con vértice `v` entre `a` y `b`, relleno y con su etiqueta. */
export const ang = (a: P, v: P, b: P, label = '', tone: Tone = 'amber', r = 8, away = r + 5) => {
  let s = degOf(v, a), t = degOf(v, b);
  if ((t - s + 360) % 360 > 180) [s, t] = [t, s];
  if (t < s) t += 360;
  return arc(v, r, s, t, tone, true) + arc(v, r, s, t, tone) + (label && text(polar(v, away, (s + t) / 2), label, tone));
};
/** Cuadrito de ángulo recto en `v`. */
export const right = (a: P, v: P, b: P, tone: Tone = 'amber', k = 4.5) => {
  const u = mul(unit(sub(a, v)), k), w = mul(unit(sub(b, v)), k);
  return path(`M${at(add(v, u))}L${at(add(add(v, u), w))}L${at(add(v, w))}`, tone);
};
/** Rayitas de "miden lo mismo". */
export const tick = (a: P, b: P, count = 1, tone: Tone = 'amber') => {
  const u = unit(sub(b, a)), w = mul(perp(u), 2.2), m = mid(a, b);
  return Array.from({ length: count }, (_, i) => add(m, mul(u, (i - (count - 1) / 2) * 1.8)))
    .map((p) => seg(add(p, w), sub(p, w), tone)).join('');
};
export const text = (p: P, s: string, tone: Tone = 'base') => `<text class="fg-${tone}" x="${n(p[0])}" y="${n(p[1] + 1.8)}">${s}</text>`;
const DIR: Record<string, P> = { n: [0, -5], s: [0, 5.5], e: [5, 0], w: [-5, 0], ne: [4, -4], nw: [-4, -4], se: [4, 4.5], sw: [-4, 4.5] };
/** Punto con nombre; `dir` es hacia dónde queda la letra. */
export const dot = (p: P, label = '', dir = 'n', tone: Tone = 'base') =>
  `<circle class="fg-${tone} fg-solid" cx="${n(p[0])}" cy="${n(p[1])}" r="1.2"/>${label && text(add(p, DIR[dir]), label, tone)}`;
/** Punto con nombre, con la letra del lado contrario a `from` (así no cae sobre el dibujo). */
export const out = (p: P, label: string, from: P, tone: Tone = 'base', d = 5) =>
  dot(p, '', 'n', tone) + text(add(p, mul(unit(sub(p, from)), d)), label, tone);
/** Triángulo con sus vértices nombrados. */
export const tri = (a: P, b: P, c: P, names = ['A', 'B', 'C'], tone: Tone = 'base') => {
  const g = mul(add(add(a, b), c), 1 / 3);
  return poly([a, b, c], tone) + [a, b, c].map((p, i) => out(p, names[i], g, tone)).join('');
};
/** Etiqueta junto a la mitad de un segmento, a `off` de distancia (signo = lado). */
export const along = (a: P, b: P, label: string, off = 5, tone: Tone = 'base') =>
  text(dist(a, b) ? add(mid(a, b), mul(perp(unit(sub(b, a))), off)) : a, label, tone);

/** Tablero: `cells` son filas de texto; cada letra es un color (. vacío, m gris, a ámbar, g verde, r rojo) y un espacio no dibuja casilla. */
export const grid = (o: P, size: number, cells: string[]) => cells.map((row, i) => [...row].map((c, j) => {
  if (c === ' ') return '';
  const p: P = [o[0] + j * size, o[1] + i * size];
  const q: P[] = [p, add(p, [size, 0]), add(p, [size, size]), add(p, [0, size])];
  const tone = ({ m: 'muted', a: 'amber', g: 'green', r: 'red' } as Record<string, Tone>)[c];
  return (tone ? fill(q, tone) : '') + poly(q, 'muted');
}).join('')).join('');

/** Fila de casillas con un texto en cada una; `cells` son sus colores, como en `grid`. */
export const row = (o: P, size: number, labels: string[], cells = '.'.repeat(labels.length)) =>
  grid(o, size, [cells]) + labels.map((s, i) => text([o[0] + size * (i + 0.5), o[1] + size / 2], s)).join('');

/** El diagrama completo: el dibujo y una frase corta debajo. */
export const fig = (caption: string, parts: string[], h = 60, w = 100) =>
  `<span class="fig"><svg viewBox="0 -1.5 ${w} ${h + 1.5}" aria-hidden="true">${parts.join('')}</svg><span class="fig__cap">${caption}</span></span>`;
export type Figures = Record<string, string>;
