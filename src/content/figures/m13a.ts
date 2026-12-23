import { add, centroid, circum, cut, dist, excenterA, foot, incenter, inradius, lineCut, mid, mul, ortho, reflect, sub, type Circle, type P } from '@/features/visual/geo';
import { ang, arc, arrow, circle, dash, dot, fig, fill, line, out, polar, poly, right, seg, text, tri, type Figures } from './draw';

const hom = (o: P, k: number) => (p: P): P => add(o, mul(sub(p, o), k));
const [A, B, C]: P[] = [[40, 8], [14, 52], [86, 52]];
const inv = (o: P, r: number) => (p: P): P => add(o, mul(sub(p, o), (r / dist(o, p)) ** 2));

/** M13, lecciones 1 (homotecia) y 2 (inversión). */
export const m13a: Figures = {
  'M13-homotecia': fig('Homotecia de centro O y razón 2: todo queda al doble de distancia de O, del mismo lado.', (() => {
    const o: P = [8, 50], t: P[] = [[30, 46], [44, 42], [32, 30]], u = t.map(hom(o, 2));
    return [...u.map((p) => dash(o, p)), fill(t, 'muted'), poly(t), fill(u), poly(u, 'amber'), dot(o, 'O', 's')];
  })(), 58),
  'M13-homotecia-negativa': fig('Con razón −1/2 la copia queda del otro lado de O, a la mitad y de cabeza.', (() => {
    const o: P = [62, 34], t: P[] = [[16, 48], [36, 52], [22, 18]], u = t.map(hom(o, -0.5));
    return [...t.map((p, i) => dash(p, u[i])), fill(t, 'muted'), poly(t), fill(u), poly(u, 'amber'), dot(o, 'O', 'n')];
  })()),
  'M13-medial': fig('El triángulo medial une los puntos medios.', (() => {
    const m = [mid(B, C), mid(C, A), mid(A, B)];
    return [fill(m), tri(A, B, C), poly(m, 'amber'), dot(m[0], 'Ma', 's'), dot(m[1], 'Mb', 'e'), dot(m[2], 'Mc', 'w')];
  })(), 62),
  'M13-centros': fig('Dos circunferencias tienen un centro de homotecia exterior (E) y uno interior (I). Ahí se cruzan las tangentes comunes.', (() => {
    const c1: P = [36, 32], c2: P = [72, 32], r1 = 9, r2 = 18, i: P = [48, 32];
    const tan = (p: P, c: P, r: number, s: number): P => polar(c, r, (p[0] < c[0] ? 180 : 0) + s * (Math.acos(r / dist(p, c)) * 180) / Math.PI);
    return [circle(c1, r1), circle(c2, r2), dash([2, 32], c2), ...[1, -1].flatMap((s) => [seg([4, 32], tan([4, 32], c2, r2, s), 'amber'), seg(tan(i, c1, r1, s), tan(i, c2, r2, s), 'green')]), dot([4, 32], 'E', 'n', 'amber'), dot(i, 'I', 'n', 'green'), dot(c1), dot(c2)];
  })()),
  'M13-tangentes-t': fig('Si se tocan en T, T es un centro de homotecia: P va a M sobre la recta TP.', (() => {
    const O: P = [50, 34], t = polar(O, 28, 200), o = hom(t, 0.5)(O), p = polar(o, 14, 40), m = polar(O, 28, 40);
    return [circle(O, 28), circle(o, 14, 'amber'), seg(t, m, 'green'), out(t, 'T', O), dot(p, 'P', 'n', 'amber'), out(m, 'M', O)];
  })(), 68),
  'M13-ej-euler': fig('La homotecia de centro G y razón −1/2 manda A a Ma y la altura de A a la mediatriz de BC.', (() => {
    const [a, b, c]: P[] = [[30, 10], [12, 64], [92, 64]], g = centroid(a, b, c), h = ortho(a, b, c), o = circum(a, b, c).c, m = mid(b, c);
    return [tri(a, b, c), seg(a, foot(a, b, c), 'amber'), seg(m, [m[0], 29], 'green'), dash(a, m), dash(h, o), dot(m, 'Ma', 's'), dot(g, 'G', 'ne', 'red'), dot(h, 'H', 'w'), dot(o, 'O', 'e')];
  })(), 72),
  'M13-ej-tangente-interior': fig('La tangente en M es paralela a AB: M es el punto medio del arco y TP es bisectriz.', (() => {
    const O: P = [50, 34], t = polar(O, 27, 60), o = hom(t, 0.55)(O), p: P = [o[0], o[1] + 27 * 0.55], w = Math.sqrt(729 - (p[1] - 34) ** 2), a: P = [50 - w, p[1]], b: P = [50 + w, p[1]], m: P = [50, 61];
    return [ang(a, t, p, '', 'amber', 8), ang(p, t, b, '', 'amber', 10), circle(O, 27), circle(o, 27 * 0.55, 'muted'), seg(a, b), seg(t, a), seg(t, b), seg(t, m, 'amber'), dash([20, 61], [80, 61]), out(t, 'T', O), dot(a, 'A', 'w'), dot(b, 'B', 'e'), dot(p, 'P', 'nw'), dot(m, 'M', 's')];
  })(), 70),
  'M13-ej-nueve': fig('Zoom de razón 1/2 desde H: la circunscrita se vuelve la circunferencia chica, con centro N.', (() => {
    const O: P = [52, 40], q = (d: number) => polar(O, 32, d), a = q(118), b = q(205), c = q(335), h = ortho(a, b, c), n = mid(O, h);
    return [circle(O, 32, 'muted'), circle(n, 16, 'amber'), tri(a, b, c), ...[a, b, c].map((p) => dash(h, p)), ...[a, b, c].map((p) => dot(mid(h, p), '', 'n', 'amber')), dot(h, 'H', 's'), dot(O, 'O', 'e'), dot(n, 'N', 's', 'amber')];
  })(), 76),
  'M13-ej-diametro': fig('A, D′ y E están en línea: el zoom desde A manda el incírculo al excírculo.', (() => {
    const [a, b, c]: P[] = [[34, 10], [22, 42], [58, 42]], i = incenter(a, b, c), j = excenterA(a, b, c), d = foot(i, b, c), d2 = reflect(d, i), e = foot(j, b, c), rj = dist(j, e);
    return [arc(j, rj, 10, 170, 'green'), circle(i, inradius(a, b, c), 'amber'), tri(a, b, c), dash(d, d2, 'amber'), seg(a, e, 'red'), dot(d, 'D', 's', 'amber'), dot(d2, 'D′', 'e', 'amber'), dot(e, 'E', 's', 'green')];
  })(), 66),
  'M13-ej-monge': fig('Monge: los tres centros de homotecia exteriores quedan en una recta.', (() => {
    const k: Circle[] = [{ c: [66, 14], r: 9 }, { c: [80, 46], r: 6 }, { c: [52, 58], r: 3.6 }];
    const x = ([p, q]: Circle[]): P => hom(p.c, p.r / (p.r - q.r))(q.c), e = [x([k[0], k[1]]), x([k[1], k[2]]), x([k[0], k[2]])];
    const m = (p: P): P => [p[0] * 0.62 + 32, p[1] * 0.62];
    return [...k.map((q) => circle(m(q.c), q.r * 0.62)), ...[[0, 1, 0], [1, 2, 1], [0, 2, 2]].map(([i, , n]) => dash(m(k[i].c), m(e[n]))), line(m(e[0]), m(e[1]), 'amber', 4), ...e.map((p) => dot(m(p), '', 'n', 'amber'))];
  })(), 82),
  'M13-try-homotecia': fig('El centro exterior X está del lado de la circunferencia chica.', (() => {
    const c1: P = [32, 28], c2: P = [74, 28];
    return [circle(c1, 7), circle(c2, 21), dash([11, 28], c2), dash([11, 28], [68, 48.2]), dash([11, 28], [68, 7.8]), dot([11, 28], 'X', 'n', 'amber'), dot(c1), dot(c2), seg(c1, [32, 35]), seg(c2, [74, 49]), text([36, 40], '2'), text([79, 39], '6'), text([22, 23], 'x', 'amber'), text([53, 23], '12')];
  })(), 54),

  // Lección 2
  'M13-inversion': fig('P está cerca del centro y su inverso P′ lejos, en la misma semirrecta. Con radio 2: 1 · 4 = 2².', (() => {
    const o: P = [36, 33], u = 15;
    return [circle(o, 2 * u, 'muted'), seg(o, [98, 33]), dot(o, 'O', 'w'), dot([o[0] + u, 33], 'P', 'n', 'amber'), dot([o[0] + 4 * u, 33], 'P′', 'n', 'amber'), text([o[0] + u / 2, 38], '1', 'amber'), text([o[0] + 3 * u, 38], 'OP′ = 4', 'amber')];
  })(), 66),
  'M13-ortogonales': fig('Ortogonales: en el corte, las tangentes forman 90°.', (() => {
    const a: Circle = { c: [34, 32], r: 24 }, d = Math.hypot(24, 18), b: Circle = { c: [34 + d, 32], r: 18 }, t = cut(a, b).sort((p, q) => p[1] - q[1])[0];
    return [circle(a.c, 24), circle(b.c, 18), seg(a.c, t, 'amber'), seg(t, b.c, 'amber'), right(a.c, t, b.c), dot(a.c, 'O', 'w'), dot(b.c), dot(t, 'T', 'n')];
  })()),
  'M13-recta-circulo': fig('Una recta que no pasa por O se vuelve una circunferencia que sí pasa por O.', (() => {
    const o: P = [30, 36], r = 26, x = o[0] + 13, i = inv(o, r), p: P = [x, 24], f: P = [x, 36], p2 = i(p), f2 = i(f);
    return [circle(o, r, 'muted'), line([x, 8], [x, 64], 'green', 3), circle(mid(o, f2), 26, 'amber'), dash(o, p2), dash(o, f2), dash(p2, f2), right(o, f, p, 'green', 3), right(o, p2, f2, 'amber', 3.5), dot(o, 'O', 'w'), dot(f, 'F', 'se'), dot(f2, 'F′', 'e'), dot(p, 'P', 'w'), dot(p2, 'P′', 'n')];
  })(), 72),
  'M13-ej-distancias': fig('Los triángulos OPQ y OQ′P′ son semejantes: comparten el ángulo de O.', (() => {
    const o: P = [12, 50], i = inv(o, 40), p = polar(o, 26, 48), q = polar(o, 33, 6), p2 = i(p), q2 = i(q);
    return [ang(q, o, p, '', 'amber', 7), ang(o, p, q, '', 'green', 6), ang(o, q2, p2, '', 'green', 7), arc(o, 40, -8, 90, 'muted'), seg(o, p2), seg(o, q2), seg(p, q, 'amber'), seg(p2, q2, 'amber'), dot(o, 'O', 'w'), dot(p, 'P', 'nw'), dot(q, 'Q', 's'), dot(p2, 'P′', 'e'), dot(q2, 'Q′', 'e')];
  })()),
  'M13-ej-raiz-bc': fig('B y C se intercambian, y la recta BC se vuelve la circunscrita.', (() => {
    const O: P = [50, 34], q = (d: number) => polar(O, 27, d), a = q(118), b = q(205), c = q(335), i = incenter(a, b, c), d = lineCut(a, i, b, c);
    return [ang(b, a, d, '', 'amber', 7), ang(d, a, c, '', 'amber', 9), circle(O, 27, 'green'), tri(a, b, c), line(b, c, 'green', 8), dash(a, d, 'amber'), arrow([b[0] + 8, b[1] + 6], [c[0] - 8, c[1] + 6], 'muted'), arrow([c[0] - 8, c[1] + 6], [b[0] + 8, b[1] + 6], 'muted')];
  })(), 68),
  'M13-ej-ptolomeo': fig('Entre tres puntos, ir por B′ nunca es más corto que ir directo de A′ a C′.', [seg([14, 40], [44, 14], 'amber'), seg([44, 14], [86, 40], 'amber'), seg([14, 40], [86, 40], 'green'), dot([14, 40], 'A′', 's'), dot([44, 14], 'B′'), dot([86, 40], 'C′', 's')], 50),
};
