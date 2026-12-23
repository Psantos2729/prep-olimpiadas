import { foot, incenter, lineCut, mid, secondCut, tangentPoint, unit, sub, type P } from '@/features/visual/geo';
import { along, ang, circle, dash, dot, fig, fill, out, polar, poly, right, seg, text, tick, tri, type Figures } from './draw';

const A: P = [40, 8], B: P = [14, 52], C: P = [86, 52];
const to = (a: P, b: P, t: number): P => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
const O: P = [50, 32], on = (d: number) => polar(O, 25, d);

/** M11, lección 3 (semejanza). */
export const m11b: Figures = {
  'M11-semejantes': fig('Misma forma, otro tamaño: los ángulos son iguales y cada lado se duplicó.', (() => {
    const s: P[] = [[6, 50], [22, 50], [6, 38]], b: P[] = [[44, 50], [76, 50], [44, 26]];
    return [ang(s[0], s[1], s[2], '', 'amber', 5), ang(b[0], b[1], b[2], '', 'amber', 7), ang(s[0], s[2], s[1], '', 'green', 4), ang(b[0], b[2], b[1], '', 'green', 6), poly(s), poly(b), text([14, 55], '4'), text([2.5, 44], '3'), text([18, 41], '5'), text([60, 55], '8'), text([40, 38], '6'), text([64, 35], '10')];
  })()),
  'M11-tales': fig('DE es paralela a BC: el triángulo ADE es una copia chica de ABC.', (() => {
    const d = to(A, B, 1 / 3), e = to(A, C, 1 / 3);
    return [fill([A, d, e]), ang(A, d, e, '', 'green', 5), ang(A, B, C, '', 'green', 7), tri(A, B, C), seg(d, e, 'amber'), dot(d, 'D', 'w'), dot(e, 'E', 'e')];
  })()),
  'M11-base-media': fig('Base media: une dos puntos medios, es paralela al tercer lado y mide la mitad.', (() => {
    const d = mid(A, B), e = mid(A, C);
    return [tri(A, B, C), seg(d, e, 'amber'), tick(A, d), tick(d, B), tick(A, e, 2), tick(e, C, 2), dot(d, 'D', 'w'), dot(e, 'E', 'e')];
  })()),
  'M11-ej-bisectriz': fig('La paralela a AD por C crea un triángulo isósceles: AE = AC.', (() => {
    const a: P = [40, 42], b: P = [12, 74], c: P = [70, 74], i = incenter(a, b, c), d = lineCut(a, i, b, c), e = lineCut(a, b, c, [c[0] + d[0] - a[0], c[1] + d[1] - a[1]]);
    return [ang(b, a, d, '', 'amber', 7), ang(d, a, c, '', 'amber', 9), ang(a, e, c, '', 'amber', 8), ang(a, c, e, '', 'amber', 8), poly([a, b, c]), seg(a, d, 'green'), seg(c, e, 'green'), dash(a, e), tick(a, e, 1, 'base'), tick(a, c, 1, 'base'), dot(a, 'A', 'w'), dot(b, 'B', 's'), dot(c, 'C', 's'), dot(d, 'D', 's'), dot(e, 'E', 'w')];
  })(), 82),
  'M11-ej-altura-recta': fig('La altura parte el triángulo en dos copias más chicas del original.', (() => {
    const a: P = [10, 48], b: P = [90, 48], d: P = [38.8, 48], c: P = [38.8, 9.6];
    return [fill([a, d, c]), fill([d, b, c], 'green'), right(a, c, b, 'base', 4), right(c, d, b, 'base', 3.5), tri(c, a, b, ['C', 'A', 'B']), seg(c, d), dot(d, 'D', 's'), text([24, 53], 'p', 'amber'), text([66, 53], 'q', 'green')];
  })()),
  'M11-ej-tangente-cuadrado': fig('Los triángulos PTA y PBT comparten el ángulo de P y tienen iguales los marcados en verde.', (() => {
    const o: P = [64, 32], k = { c: o, r: 24 }, p: P = [10, 40], t = tangentPoint(p, k)[1] < 32 ? tangentPoint(p, k) : secondCut(k, tangentPoint(p, k), sub(tangentPoint(p, k), foot(tangentPoint(p, k), p, o)));
    const u = unit(sub([88, 44], p)), b2 = ((): P[] => { const w = sub(p, o), m = u[0] * w[0] + u[1] * w[1], q = Math.sqrt(m * m - (w[0] ** 2 + w[1] ** 2 - 576)); return [-m - q, -m + q].map((s) => [p[0] + u[0] * s, p[1] + u[1] * s]); })();
    return [ang(t, p, b2[0], '', 'amber', 10), ang(p, t, b2[0], '', 'green', 8), ang(t, b2[1], p, '', 'green', 11), circle(o, 24, 'muted'), seg(p, t, 'amber'), seg(p, b2[1]), seg(t, b2[0]), seg(t, b2[1]), dot(p, 'P', 's'), out(t, 'T', o), dot(b2[0], 'A', 'sw'), out(b2[1], 'B', o)];
  })()),
  'M11-ej-ptolomeo': fig('K parte la diagonal AC. Los dos ángulos amarillos en B son iguales.', (() => {
    const a = on(140), b = on(215), c = on(330), d = on(50), an = (p: P) => Math.atan2(b[1] - p[1], p[0] - b[0]) * 180 / Math.PI, k = lineCut(a, c, b, polar(b, 10, an(a) - (an(d) - an(c))));
    return [ang(a, b, k, '', 'amber', 9), ang(d, b, c, '', 'amber', 12), circle(O, 25, 'muted'), poly([a, b, c, d]), seg(a, c), seg(b, d), seg(b, k, 'amber'), ...[a, b, c, d].map((p, i) => out(p, 'ABCD'[i], O)), dot(k, 'K', 'ne', 'amber')];
  })(), 66),
  'M11-medianas': fig('Las medianas van a los puntos medios y se cortan en G: 2 partes del lado del vértice y 1 del otro.', (() => {
    const m = mid(B, C), n = mid(C, A), g = to(A, m, 2 / 3);
    return [tri(A, B, C), seg(A, g, 'amber'), seg(g, m, 'green'), seg(B, n, 'muted'), dash(m, n), dot(m, 'M', 's'), dot(n, 'N', 'e'), dot(g, 'G', 'nw'), along(A, g, '2', -4, 'amber'), along(g, m, '1', -4, 'green')];
  })()),
  'M11-try-bisectriz': fig('La bisectriz reparte BC en la razón 8 a 6.', (() => {
    const b: P = [10, 50], c: P = [80, 50], a: P = [54.8, 16.4], d: P = [50, 50];
    return [ang(b, a, d, '', 'amber', 7), ang(d, a, c, '', 'amber', 9), tri(a, b, c), seg(a, d, 'amber'), dot(d, 'D', 's'), along(b, a, '8', -5), along(a, c, '6', -5), text([30, 56], '?'), text([65, 56], '?')];
  })(), 62),
};
