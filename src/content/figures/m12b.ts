import { cut, dist, foot, mid, ortho, type Circle, type P } from '@/features/visual/geo';
import { along, ang, circle, dash, dot, fig, fill, line, out, polar, poly, right, seg, text, tick, tri, type Figures } from './draw';

/** Cortes de la recta que pasa por `p` con ángulo `deg` con la circunferencia, del más cercano (en ese sentido) al más lejano. */
export const chord = (k: Circle, p: P, deg: number): [P, P] => {
  const q = polar(p, 1, deg), u: P = [q[0] - p[0], q[1] - p[1]], w: P = [p[0] - k.c[0], p[1] - k.c[1]];
  const b = u[0] * w[0] + u[1] * w[1], s = Math.sqrt(b * b - (w[0] ** 2 + w[1] ** 2 - k.r ** 2));
  return [-b - s, -b + s].map((t): P => [p[0] + u[0] * t, p[1] + u[1] * t]) as [P, P];
};
const O: P = [50, 32], K = { c: O, r: 25 };
const L: Circle = { c: [36, 32], r: 22 }, N: Circle = { c: [68, 32], r: 18 }, [P1, P2] = cut(L, N).sort((x, y) => x[1] - y[1]);
const [A, B, C]: P[] = [[40, 8], [14, 52], [86, 52]];

/** M12, lecciones 3 (potencia y eje radical) y 4 (trigonometría del triángulo). */
export const m12b: Figures = {
  'M12-secante': fig('La secante corta en dos puntos; la tangente toca en uno.', [circle(O, 25), line([14, 44], [88, 26], 'amber', 4), line([14, 7], [86, 7], 'green', 4), text([87, 33], 'secante', 'amber'), text([84, 13], 'tangente', 'green'), dot([50, 7], '', 'n', 'green'), ...chord(K, [14, 44], (Math.atan2(18, 74) * 180) / Math.PI).map((p) => dot(p, '', 'n', 'amber'))], 62),
  'M12-signo': fig('Fuera: potencia positiva. Sobre la circunferencia: cero. Dentro: negativa.', [circle([42, 32], 24), dot([42, 32], 'O', 'w'), dot([82, 20], '+', 'e', 'green'), dot(polar([42, 32], 24, 325), '0', 'se', 'amber'), dot([48, 18], '−', 'e', 'red')], 62),
  'M12-potencia': fig('Desde P, todas las rectas dan el mismo producto: PA · PB = PC · PD = PT².', (() => {
    const k = { c: [64, 34] as P, r: 23 }, p: P = [10, 40], [a, b] = chord(k, p, 18), [c, d] = chord(k, p, -5), g = (Math.asin(23 / dist(p, k.c)) * 180) / Math.PI, base = (Math.atan2(40 - 34, 54) * 180) / Math.PI, t = polar(p, Math.sqrt(dist(p, k.c) ** 2 - 529), base - g);
    return [circle(k.c, 23), seg(p, b, 'amber'), seg(p, d, 'green'), seg(p, t, 'red'), dot(p, 'P', 'nw'), dot(a, 'A', 'nw'), out(b, 'B', k.c), dot(c, 'C', 'nw'), out(d, 'D', k.c), out(t, 'T', k.c)];
  })(), 66),
  'M12-eje': fig('Eje radical: desde cualquier punto de la recta amarilla, las dos circunferencias tienen la misma potencia.', [circle(L.c, L.r), circle(N.c, N.r), line(P1, P2, 'amber', 10), dash(L.c, N.c), right([P1[0], 10], [P1[0], 32], N.c, 'amber', 3.5), dot(P1), dot(P2), dot(L.c), dot(N.c)], 62),
  'M12-ej-cuerdas': fig('4 · 6 = 3 · PD.', (() => {
    const p: P = [44, 28], [a, b] = chord(K, p, -20), [c, d] = chord(K, p, 70);
    return [circle(O, 25, 'muted'), seg(a, b, 'amber'), seg(c, d, 'green'), dot(p, 'P', 'ne'), out(a, 'A', O), out(b, 'B', O), out(d, 'C', O), out(c, 'D', O), along(a, p, '4', 4, 'amber'), along(p, b, '6', 4, 'amber'), along(p, d, '3', -4, 'green'), along(c, p, '?', -4, 'green')];
  })(), 64),
  'M12-ej-centro-radical': fig('Las tres cuerdas comunes pasan por el mismo punto.', (() => {
    const k: Circle[] = [{ c: [38, 30], r: 21 }, { c: [64, 28], r: 19 }, { c: [52, 50], r: 20 }], t = ['base', 'base', 'base'] as const;
    return [...k.map((q, i) => circle(q.c, q.r, t[i])), ...[[0, 1], [1, 2], [0, 2]].map(([i, j]) => { const [p, q] = cut(k[i], k[j]); return seg(p, q, 'amber') + dot(p) + dot(q); })];
  })(), 74),
  'M12-ej-tangente-comun': fig('La recta PQ parte en dos la tangente común XY.', (() => {
    const l: Circle = { c: [34, 34], r: 24 }, n: Circle = { c: [68, 40], r: 18 }, [q, p] = cut(l, n).sort((x, y) => x[1] - y[1]), x: P = [34, 58], y: P = [68, 58];
    return [circle(l.c, 24), circle(n.c, 18), seg([14, 58], [88, 58]), line(q, [(p[0] - q[0]) * (58 - q[1]) / (p[1] - q[1]) + q[0], 58], 'amber', 5), tick(x, [51, 58]), tick([51, 58], y), dot(q, 'P', 'n'), dot(p, 'Q', 'w'), dot(x, 'X', 's'), dot(y, 'Y', 's'), dot([51, 58], 'M', 'sw')];
  })(), 68),
  'M12-ej-ortocentro': fig('D y E están en la circunferencia de diámetro AB; las alturas son dos de sus cuerdas.', (() => {
    const o = mid(A, B), d = foot(A, B, C), e = foot(B, C, A);
    return [circle(o, dist(o, A), 'green'), tri(A, B, C), seg(A, d, 'amber'), seg(B, e, 'amber'), dot(d, 'D', 's'), dot(e, 'E', 'e'), dot(ortho(A, B, C), 'H', 'e', 'red')];
  })(), 62),

  // Lección 4
  'M12-seno': fig('Seno: opuesto entre hipotenusa. Coseno: adyacente entre hipotenusa.', [ang([82, 48], [18, 48], [82, 10], 'θ', 'amber', 12, 17), right([82, 10], [82, 48], [18, 48], 'base'), seg([18, 48], [82, 48], 'green'), seg([82, 48], [82, 10], 'red'), seg([18, 48], [82, 10]), text([50, 54], 'adyacente', 'green'), text([69, 34], 'opuesto', 'red'), text([38, 24], 'hipotenusa')], 60),
  'M12-stewart': fig('Stewart usa la ceviana d y los pedazos m y n del lado a.', (() => {
    const d: P = [42, 52], a: P = [50, 8];
    return [tri(a, B, C), seg(a, d, 'amber'), dot(d, 'D', 's'), along(B, d, 'm', 4), along(d, C, 'n', 4), along(a, B, 'c', 5), along(C, a, 'b', 5), along(a, d, 'd', -4, 'amber')];
  })(), 62),
  'M12-ej-cosenos': fig('Dos lados y el ángulo entre ellos: ley de cosenos.', (() => {
    const a: P = [22, 52], c = polar(a, 40, 60), b: P = [86, 52];
    return [ang(c, a, b, '60°', 'amber', 9, 16), tri(a, b, c, ['A', 'B', 'C']), along(a, c, '5', -5), text([54, 58], '8'), along(c, b, '?', -5, 'amber')];
  })(), 62),
  'M12-ej-mediana': fig('La mediana desde A llega al punto medio D.', (() => {
    const d = mid(B, C);
    return [tri(A, B, C), seg(A, d, 'amber'), tick(B, d), tick(d, C), dot(d, 'D', 's'), text([34, 58], 'a/2'), text([67, 58], 'a/2')];
  })(), 62),
  'M12-ej-viviani': fig('Las tres distancias (colores) sumadas dan siempre la altura.', (() => {
    const t: P[] = [[50, 6], [22, 54.5], [78, 54.5]], p: P = [46, 38], f = [foot(p, t[1], t[2]), foot(p, t[2], t[0]), foot(p, t[0], t[1])];
    return [fill([p, t[1], t[2]]), fill([p, t[2], t[0]], 'green'), fill([p, t[0], t[1]], 'red'), ...t.map((q) => seg(p, q, 'muted')), poly(t), seg(p, f[0], 'amber'), seg(p, f[1], 'green'), seg(p, f[2], 'red'), dot(p, 'P', 'n')];
  })(), 60),
};
