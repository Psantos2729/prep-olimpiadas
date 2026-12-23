import { add, circum, dist, foot, incenter, lineCut, mid, mul, reflect, secondCut, sub, type P } from '@/features/visual/geo';
import { arc, arrow, circle, dash, dot, fig, fill, line, out, polar, poly, right, seg, text, tick, tri, type Figures } from './draw';

const turn = (o: P, deg: number, k: number) => (p: P): P => { const d = dist(o, p), g = (Math.atan2(o[1] - p[1], p[0] - o[0]) * 180) / Math.PI; return polar(o, d * k, g + deg); };
const to = (a: P, b: P, t: number): P => add(a, mul(sub(b, a), t));
const [A, B, C]: P[] = [[40, 8], [14, 52], [86, 52]];
/** Segundo corte de las circunferencias XYZ y XUV (las dos pasan por X). */
const second = (x: P, y: P, z: P, u: P, v: P): P => { const k = circum(x, y, z), n = circum(x, u, v), d = sub(n.c, k.c); return secondCut(k, x, [-d[1], d[0]]); };

/** M13, lecciones 3 (espiral y polar), 4 (Ceva y Menelao) y 5 (Desargues, Pappus, Pascal). */
export const m13b: Figures = {
  'M13-espiral': fig('Semejanza espiral de centro X: gira 90° y agranda al doble.', (() => {
    const x: P = [66, 52], f = turn(x, 90, 2), a: P = [66 + 21, 52], b: P = [66 + 21, 36], c = f(a), d = f(b);
    return [fill([x, a, b], 'muted'), poly([x, a, b]), fill([x, c, d]), poly([x, c, d], 'amber'), arc(x, 13, 20, 80, 'green'), arrow(polar(x, 13, 78), polar(x, 13.2, 92), 'green'), dot(x, 'X', 's'), dot(a, 'A', 's'), dot(b, 'B', 'n'), dot(c, 'C', 'e'), dot(d, 'D', 'w')];
  })()),
  'M13-polar': fig('La polar de P es perpendicular a OP y pasa por su inverso P′.', (() => {
    const o: P = [32, 32], r = 22, p: P = [84, 32], q: P = [32 + (r * r) / 52, 32];
    return [circle(o, r), seg(o, p, 'muted'), line([q[0], 8], [q[0], 56], 'amber', 3), right(p, q, [q[0], 8], 'amber', 3.5), dot(o, 'O', 'w'), dot(p, 'P', 'e'), dot(q, 'P′', 'sw'), text([q[0] + 9, 8], 'polar', 'amber')];
  })(), 64),
  'M13-polar-tangentes': fig('Si P está afuera, la polar une los dos puntos de tangencia.', (() => {
    const o: P = [32, 32], r = 22, p: P = [84, 32], g = (Math.acos(r / 52) * 180) / Math.PI, s = polar(o, r, g), t = polar(o, r, -g), m = mid(s, t);
    return [circle(o, r), seg(o, p, 'muted'), seg(o, s), right(o, s, p, 'base', 3.5), seg(p, s, 'green'), seg(p, t, 'green'), line(s, t, 'amber', 5), right(p, m, s, 'amber', 3.5), dot(o, 'O', 'w'), dot(p, 'P', 'e'), dot(m, 'M', 'sw'), text([s[0] + 7, s[1] - 2.5], 'T₁'), text([t[0] + 7, t[1] + 2], 'T₂')];
  })(), 64),
  'M13-la-hire': fig('La Hire: Q está en la polar de P (amarilla) y entonces P está en la polar de Q (verde).', (() => {
    const o: P = [32, 34], r = 20, p: P = [78, 34], x = 32 + (r * r) / 46, q: P = [x, 6], d = sub(q, o), qi = add(o, mul(d, (r * r) / (d[0] ** 2 + d[1] ** 2)));
    return [circle(o, r), line([x, 8], [x, 60], 'amber', 5), line(qi, p, 'green', 14), dash(o, q), dash(o, p), dot(o, 'O', 'w'), dot(p, 'P', 'n'), dot(q, 'Q', 'e')];
  })(), 68),
  'M13-ej-espiral': fig('X es el segundo corte de las circunferencias PAC y PBD: ahí está el centro de la espiral.', (() => {
    const p: P = [46, 12], a: P = [37, 24], b: P = [19, 48], c: P = [70.5, 36.5], d: P = [83, 49], x = second(p, a, c, b, d), k = circum(p, a, c), n = circum(p, b, d);
    return [circle(k.c, k.r, 'muted'), circle(n.c, n.r, 'muted'), seg(p, a), seg(p, c), fill([x, a, b]), fill([x, c, d], 'green'), poly([x, a, b], 'amber'), poly([x, c, d], 'green'), dot(p, 'P', 'n'), dot(a, 'A', 'w'), dot(b, 'B', 'w'), dot(c, 'C', 'e'), dot(d, 'D', 'e'), dot(x, 'X', 'ne')];
  })(), 84),
  'M13-ej-miquel': fig('Cuatro rectas forman cuatro triángulos; sus cuatro circunferencias pasan por M.', (() => {
    const p: P = [46, 6], a: P = [38, 26], d: P = [58, 36], b: P = [26, 56], c: P = [65.2, 54], q = lineCut(a, d, b, c);
    const f = ([x, y]: P): P => [x * 0.8 + 8, y * 0.8 + 14], k = [[p, a, d], [p, b, c], [q, a, b], [q, d, c]].map(([x, y, z]) => circum(f(x), f(y), f(z))), m = second(f(p), f(a), f(d), f(b), f(c));
    return [...k.map((o) => circle(o.c, o.r, 'muted')), seg(f(p), f(b)), seg(f(p), f(c)), seg(f(a), f(q)), seg(f(b), f(q)), dot(f(p), 'P', 'n'), dot(f(a), 'A', 'w'), dot(f(b), 'B', 'w'), dot(f(c), 'C', 's'), dot(f(d), 'D', 'ne'), dot(f(q), 'Q', 'e'), dot(m, 'M', 'n', 'amber')];
  })(), 72),

  // Lección 4
  'M13-concurrentes': fig('Concurrentes: las tres pasan por el mismo punto.', [...[20, 80, 140].map((d) => line(polar([50, 28], 22, d), polar([50, 28], 22, d + 180), 'base', 3)), dot([50, 28], '', 'n', 'amber')], 56),
  'M13-colineales': fig('Colineales: los tres puntos están en la misma recta.', [line([20, 42], [80, 16], 'muted', 6), dot([24, 40.3], '', 'n', 'amber'), dot([46, 30.7], '', 'n', 'amber'), dot([74, 18.6], '', 'n', 'amber')], 56),
  'M13-ceva': fig('Ceva: recorre B → D → C → E → A → F → B. Cada color es una razón.', (() => {
    const d = to(B, C, 0.4), e = to(C, A, 0.5), p = lineCut(A, d, B, e), f = lineCut(C, p, A, B);
    return [seg(A, d, 'muted'), seg(B, e, 'muted'), seg(C, f, 'muted'), seg(B, C, 'amber'), seg(C, A, 'green'), seg(A, B, 'red'), dot(A, 'A'), dot(B, 'B', 'sw'), dot(C, 'C', 'se'), dot(d, 'D', 's', 'amber'), dot(e, 'E', 'ne', 'green'), dot(f, 'F', 'w', 'red'), dot(p)];
  })(), 62),
  'M13-menelao': fig('Menelao: una recta corta los tres lados; aquí F queda en la prolongación de AB.', (() => {
    const [a, b, c]: P[] = [[34, 34], [16, 64], [84, 64]], d = mid(b, c), e = to(c, a, 0.7), f = lineCut(d, e, a, b);
    return [tri(a, b, c), dash(a, f), line(d, f, 'amber', 4), dot(d, 'D', 's'), dot(e, 'E', 'e'), dot(f, 'F', 'w')];
  })(), 74),
  'M13-ej-gergonne': fig('Unir cada vértice con el punto donde el incírculo toca el lado opuesto: concurren.', (() => {
    const i = incenter(A, B, C), d = foot(i, B, C), e = foot(i, C, A), f = foot(i, A, B);
    return [circle(i, dist(i, d), 'muted'), tri(A, B, C), seg(A, d, 'amber'), seg(B, e, 'amber'), seg(C, f, 'amber'), dot(d, 'D', 's'), dot(e, 'E', 'ne'), dot(f, 'F', 'w'), dot(lineCut(A, d, B, e), '', 'n', 'red')];
  })(), 62),
  'M13-ej-menelao': fig('La recta DE corta a la prolongación de AB en F, con AF = AB.', (() => {
    const [a, b, c]: P[] = [[36, 40], [18, 72], [84, 72]], d = mid(b, c), e = to(c, a, 2 / 3), f = reflect(b, a);
    return [tri(a, b, c), dash(a, f), seg(d, f, 'amber'), tick(b, d), tick(d, c), dot(d, 'D', 's'), dot(e, 'E', 'e'), dot(f, 'F', 'w')];
  })(), 80),
  'M13-ej-areas': fig('La razón de las áreas amarilla y verde es la misma que BD : DC.', (() => {
    const d = to(B, C, 0.4), p = to(A, d, 0.55);
    return [fill([A, B, p]), fill([A, C, p], 'green'), tri(A, B, C), seg(A, d), seg(B, p), seg(C, p), dot(p, 'P', 's'), dot(d, 'D', 's')];
  })(), 62),

  // Lección 5
  'M13-desargues': fig('Las rectas AA′, BB′ y CC′ concurren en O; entonces los cortes de lados P, Q y R quedan en línea.', (() => {
    const o: P = [69.3, 22.4], a: P = [59.4, 34.5], b: P = [38.6, 47.8], c: P = [56.5, 20.4], a2 = to(o, a, 1.74), b2 = to(o, b, 1.32), c2 = to(o, c, 2.34);
    const p = lineCut(b, c, b2, c2), q = lineCut(c, a, c2, a2), r = lineCut(a, b, a2, b2);
    return [...[a2, b2, c2].map((x) => dash(o, x)), ...[[b, c, p], [b2, c2, p], [c, a, q], [c2, a2, q], [a, b, r], [a2, b2, r]].map(([x, , z]) => seg(x, z, 'muted')), line(r, q, 'amber', 5), fill([a, b, c]), poly([a, b, c]), fill([a2, b2, c2], 'green'), poly([a2, b2, c2], 'green'), dot(o, 'O', 'e'), ...[p, q, r].map((x, i) => dot(x, 'PQR'[i], 's', 'amber'))];
  })(), 92),
  'M13-pappus': fig('Pappus: al unir en cruz, los tres cortes, X, Y y Z, quedan en línea.', (() => {
    const a: P[] = [[10, 20], [42, 16], [86, 10.5]], b: P[] = [[14, 56], [50, 59], [90, 62.3]], x = (i: number, j: number) => lineCut(a[i], b[j], a[j], b[i]), z = [x(0, 1), x(1, 2), x(2, 0)];
    return [line(a[0], a[2], 'base', 5), line(b[0], b[2], 'base', 5), ...[[0, 1], [1, 2], [2, 0]].flatMap(([i, j]) => [seg(a[i], b[j], 'muted'), seg(a[j], b[i], 'muted')]), line(z[0], z[1], 'amber', 8), ...a.map((p, i) => dot(p, 'ABC'[i])), ...b.map((p, i) => dot(p, 'ABC'[i] + '′', 's')), ...z.map((p, i) => dot(p, 'XYZ'[i], 's', 'amber'))];
  })(), 72),
  'M13-pascal': fig('Pascal: lados opuestos del mismo color. Sus tres cortes quedan en línea.', (() => {
    const o: P = [50, 45], p = [330, 32, 84, 262, 213, 152].map((d) => polar(o, 22, d)), t = ['green', 'red', 'base'] as const, z = [0, 1, 2].map((i) => lineCut(p[i], p[i + 1], p[i + 3], p[(i + 4) % 6]));
    return [circle(o, 22, 'muted'), ...z.flatMap((q, i) => [dash(q, p[i]), dash(q, p[i + 1]), dash(q, p[i + 3]), dash(q, p[(i + 4) % 6])]), ...[0, 1, 2, 3, 4, 5].map((i) => seg(p[i], p[(i + 1) % 6], t[i % 3])), line(z[0], z[1], 'amber', 5), ...p.map((q, i) => out(q, 'ABCDEF'[i], o)), ...z.map((q) => dot(q, '', 'n', 'amber'))];
  })(), 90),
  'M13-ej-tangentes-pascal': fig('T y los dos cortes de lados quedan en la recta amarilla.', (() => {
    const o: P = [34, 29], q = (d: number) => polar(o, 18, d), a = q(50), b = q(156), c = q(281), d = q(346), n = (p: P): P => [p[0] - (p[1] - o[1]), p[1] + (p[0] - o[0])];
    const t = lineCut(a, n(a), c, n(c)), x = lineCut(a, b, c, d), y = lineCut(a, d, b, c);
    return [circle(o, 18), seg(a, t, 'green'), seg(c, t, 'green'), seg(b, x, 'muted'), seg(c, x, 'muted'), seg(a, y, 'muted'), seg(b, y, 'muted'), line(x, y, 'amber', 3), ...[a, b, c, d].map((p, i) => out(p, 'ABCD'[i], o)), dot(t, 'T', 'e', 'amber'), dot(x, '', 'n', 'amber'), dot(y, '', 'n', 'amber')];
  })(), 90),
  'M13-ej-paralelos': fig('Lados paralelos y distinto tamaño: las rectas AA′, BB′ y CC′ se cortan en un punto.', (() => {
    const o: P = [8, 32], a: P = [38, 20], b: P = [28, 34], c: P = [44, 44], g = (p: P) => to(o, p, 2);
    return [...[a, b, c].map((p) => dash(o, g(p))), fill([a, b, c]), poly([a, b, c]), fill([a, b, c].map(g), 'green'), poly([a, b, c].map(g), 'green'), dot(o, '', 'n', 'amber'), dot(a, 'A', 'n'), dot(b, 'B', 'sw'), dot(c, 'C', 's'), dot(g(a), 'A′', 'e'), dot(g(b), 'B′', 'n'), dot(g(c), 'C′', 's')];
  })(), 64),
};
