import { add, centroid, circum, dist, excenterA, foot, incenter, inradius, mid, mul, ortho, reflect, sub, unit, type P } from '@/features/visual/geo';
import { along, ang, arrow, circle, dash, dot, fig, fill, line, out, polar, poly, right, seg, text, tick, tri, type Figures } from './draw';

const [A, B, C]: P[] = [[40, 8], [14, 52], [86, 52]];
const I = incenter(A, B, C), r = inradius(A, B, C), D = foot(I, B, C), E = foot(I, C, A), F = foot(I, A, B);
const inc = circle(I, r, 'amber');
// Triángulo con su excírculo de A
const [XA, XB, XC]: P[] = [[34, 8], [24, 38], [58, 38]], J = excenterA(XA, XB, XC), rj = dist(J, foot(J, XB, XC));
const ext = (p: P, q: P) => add(p, mul(unit(sub(q, p)), 66));
const exc = circle(J, rj, 'green') + dash(XB, ext(XA, XB)) + dash(XC, ext(XA, XC));
// Circunferencia circunscrita grande
const O: P = [50, 34], on = (d: number, k = 27) => polar(O, k, d);
const [a, b, c] = [on(112), on(208), on(332)], big = circle(O, 27, 'muted');
// Triángulo con O, G y H bien separados
const [U, V, W]: P[] = [[30, 10], [12, 64], [92, 64]], H2 = ortho(U, V, W), G2 = centroid(U, V, W), O2 = circum(U, V, W).c, M2 = mid(V, W);
const H = ortho(a, b, c), M = mid(b, c), a2 = reflect(a, O);

/** M12, lecciones 1 (incentro y excentros) y 2 (ortocentro, Euler, nueve puntos). */
export const m12a: Figures = {
  'M12-lados': fig('Cada lado lleva la letra minúscula del vértice de enfrente.', [tri(A, B, C), along(B, C, 'a', 5, 'amber'), along(C, A, 'b', 5, 'amber'), along(A, B, 'c', 5, 'amber')], 62),
  'M12-bisectrices': fig('La bisectriz interior y la exterior de B forman 90°.', (() => {
    const v: P = [50, 50], p = polar(v, 42, 60), i = polar(v, 40, 30), e = polar(v, 34, 120);
    return [ang([90, 50], v, i, '', 'amber', 12), ang(i, v, p, '', 'amber', 14), ang(p, v, e, '', 'green', 11), ang(e, v, [10, 50], '', 'green', 13), right(i, v, e, 'base', 6), seg(v, [92, 50]), dash(v, [12, 50]), seg(v, p), seg(v, i, 'amber'), seg(v, e, 'green'), dot(v, 'B', 's'), text([88, 24], 'interior', 'amber'), text([26, 14], 'exterior', 'green')];
  })()),
  'M12-incentro': fig('El incentro I está a la misma distancia r de los tres lados.', [inc, ...[A, B, C].map((p) => seg(p, I, 'muted')), dash(I, D, 'amber'), dash(I, E, 'amber'), dash(I, F, 'amber'), right(I, D, C, 'base', 3), tri(A, B, C), dot(I, 'I', 'ne'), text([D[0] + 3.5, D[1] - 7], 'r', 'amber')], 62),
  'M12-excentro': fig('El excírculo de A toca BC por fuera y las prolongaciones de AB y AC.', [exc, dash(XA, J, 'green'), tri(XA, XB, XC), dot(J, 'I', 'e', 'green'), text([J[0] + 8, J[1] + 2], 'A', 'green')], 98),
  'M12-tangentes': fig('Las dos tangentes desde P miden lo mismo.', (() => {
    const o: P = [32, 30], p: P = [88, 30], g = (Math.acos(22 / 56) * 180) / Math.PI, x = polar(o, 22, g), y = polar(o, 22, -g);
    return [circle(o, 22), dash(o, p), seg(o, x), seg(o, y), seg(p, x, 'amber'), seg(p, y, 'amber'), tick(p, x), tick(p, y), right(o, x, p, 'base', 3.5), right(o, y, p, 'base', 3.5), dot(o, 'O', 'w'), dot(p, 'P', 'e'), out(x, 'X', o), out(y, 'Y', o)];
  })()),
  'M12-area-r': fig('Tres triángulos con la misma altura r y bases a, b y c.', [fill([I, B, C]), fill([I, C, A], 'green'), fill([I, A, B], 'red'), ...[A, B, C].map((p) => seg(p, I)), ...[D, E, F].map((p) => dash(I, p, 'base')), tri(A, B, C), along(B, C, 'a', 5, 'amber'), along(C, A, 'b', 5, 'green'), along(A, B, 'c', 5, 'red'), dot(I)], 62),
  'M12-ej-tangentes': fig('Mismo color, misma longitud: x, y, z.', [circle(I, r, 'muted'), seg(A, E, 'amber'), seg(A, F, 'amber'), seg(B, F, 'green'), seg(B, D, 'green'), seg(C, D, 'red'), seg(C, E, 'red'), along(A, E, 'x', -4, 'amber'), along(A, F, 'x', 4, 'amber'), along(B, F, 'y', -4, 'green'), along(B, D, 'y', 5, 'green'), along(D, C, 'z', 5, 'red'), along(C, E, 'z', 4, 'red'), dot(A, 'A'), dot(B, 'B', 'sw'), dot(C, 'C', 'se'), dot(D, 'D', 's'), out(E, 'E', I), out(F, 'F', I)], 62),
  'M12-ej-lema': fig('M está a la misma distancia de B, de I y de C.', (() => {
    const i = incenter(a, b, c), m = on(270);
    return [ang(b, a, i, '', 'amber', 7), ang(i, a, c, '', 'amber', 9), big, tri(a, b, c), seg(a, i, 'muted'), seg(m, b, 'amber'), seg(m, i, 'amber'), seg(m, c, 'amber'), seg(b, i, 'muted'), tick(m, b, 1, 'base'), tick(m, i, 1, 'base'), tick(m, c, 1, 'base'), dot(i, 'I', 'ne'), dot(m, 'M', 's')];
  })(), 70),
  'M12-ej-incirculo-excirculo': fig('El incírculo toca BC en D y el excírculo en D′: BD = CD′.', (() => {
    const i = incenter(XA, XB, XC), d = foot(i, XB, XC), d2 = foot(J, XB, XC);
    return [exc, circle(i, inradius(XA, XB, XC), 'amber'), poly([XA, XB, XC]), seg(XB, d, 'red'), seg(d2, XC, 'red'), tick(XB, d), tick(d2, XC), dot(XA, 'A'), dot(XB, 'B', 'w'), dot(XC, 'C', 'e'), dot(d, 'D', 'n', 'amber'), dot(d2, 'D′', 's', 'green')];
  })(), 98),
  'M12-ej-angulo-excentro': fig('Los ángulos rectos en B y C ponen a B, I, C y el excentro en una misma circunferencia.', (() => {
    const i = incenter(XA, XB, XC), o = mid(i, J);
    return [circle(o, dist(o, i), 'muted'), poly([XB, i, XC, J], 'amber'), right(i, XB, J, 'base'), right(i, XC, J, 'base'), poly([XA, XB, XC]), dot(XA, 'A'), dot(XB, 'B', 'w'), dot(XC, 'C', 'e'), dot(i, 'I', 'n', 'amber'), dot(J, 'excentro', 's', 'green')];
  })(), 82),

  // Lección 2
  'M12-circuncentro': fig('Circuncentro O: misma distancia a los tres vértices.', [big, ...[a, b, c].map((p) => seg(O, p, 'amber')), tri(a, b, c), dot(O, 'O', 'e', 'amber')], 68),
  'M12-baricentro': fig('Baricentro G: donde se cortan las medianas, a 2/3 de cada una.', (() => {
    const n = mid(C, A), p = mid(A, B), m = mid(B, C), g = centroid(A, B, C);
    return [seg(A, m, 'amber'), seg(B, n, 'amber'), seg(C, p, 'amber'), tri(A, B, C), dot(m), dot(n), dot(p), dot(g, 'G', 'ne', 'red')];
  })(), 60),
  'M12-antipoda': fig('A′ es la antípoda de A: el otro extremo del diámetro.', [big, seg(a, a2, 'amber'), dot(O, 'O', 'ne'), out(a, 'A', O), out(a2, 'A′', O, 'amber')], 68),
  'M12-mediana-hipotenusa': fig('El punto medio de la hipotenusa está igual de lejos de los tres vértices: 5, 5 y 5.', (() => {
    const p: P = [22, 15], q: P = [22, 54], s: P = [74, 54], m = mid(p, s);
    return [circle(m, dist(m, p), 'muted'), poly([p, q, s]), right(p, q, s), seg(q, m, 'amber'), dot(m, '', 'n', 'amber'), along(p, m, '5', -5), along(m, s, '5', -5), along(q, m, '5', 5, 'amber'), text([18, 35], '6'), text([48, 59], '8')];
  })(), 69),
  'M12-trapecio-isosceles': fig('Trapecio isósceles: siempre cabe en una circunferencia.', (() => {
    const q = [on(125), on(200), on(340), on(55)];
    return [big, poly(q), seg(q[0], q[3], 'amber'), seg(q[1], q[2], 'amber'), tick(q[0], q[1]), tick(q[2], q[3])];
  })(), 68),
  'M12-euler': fig('O, G y H siempre están en una misma recta, y HG es el doble de GO.', [tri(U, V, W), line(H2, O2, 'amber', 10), dot(H2, 'H'), dot(G2, 'G'), dot(O2, 'O'), text([(H2[0] + G2[0]) / 2, 53], '2', 'amber'), text([(O2[0] + G2[0]) / 2, 53], '1', 'amber')], 72),
  'M12-nueve': fig('Los nueve puntos: medios de los lados (amarillo), pies de las alturas (verde) y medios de AH, BH, CH (rojo).', (() => {
    const [p, q, s]: P[] = [[42, 5], [10, 60], [88, 60]], h = ortho(p, q, s), k = circum(mid(p, q), mid(q, s), mid(s, p));
    return [seg(p, foot(p, q, s), 'muted'), seg(q, foot(q, s, p), 'muted'), seg(s, foot(s, p, q), 'muted'), circle(k.c, k.r), poly([p, q, s]), ...[mid(p, q), mid(q, s), mid(s, p)].map((x) => dot(x, '', 'n', 'amber')), ...[foot(p, q, s), foot(q, s, p), foot(s, p, q)].map((x) => dot(x, '', 'n', 'green')), ...[p, q, s].map((x) => dot(mid(x, h), '', 'n', 'red')), dot(h, 'H', 'ne')];
  })(), 68),
  'M12-vector': fig('El vector (3, 4) y el (−4, 3) son perpendiculares: su producto escalar es 0.', (() => {
    const o: P = [54, 50], u: P = [78, 18], v: P = [22, 26];
    return [line([14, 50], [86, 50], 'muted', 4), line([54, 54], [54, 10], 'muted', 2), arrow(o, u), arrow(o, v, 'green'), right(u, o, v, 'base'), text([86, 16], '(3, 4)', 'amber'), text([16, 21], '(−4, 3)', 'green'), dot(o)];
  })()),
  'M12-ej-ah2om': fig('OM une dos puntos medios del triángulo AHA′: por eso mide la mitad de AH.', [big, tri(a, b, c), dash(a, a2), dash(H, a2), seg(a, H, 'amber'), seg(O, M, 'green'), dot(H, 'H', 'w'), dot(O, 'O', 'e'), dot(M, 'M', 'sw'), out(a2, 'A′', O)], 70),
  'M12-ej-euler': fig('AH y OM son paralelas: los dos triángulos amarillos son semejantes, el de arriba el doble.', [fill([U, H2, G2]), fill([M2, O2, G2]), tri(U, V, W), seg(U, M2), seg(H2, O2), seg(U, H2, 'amber'), seg(O2, M2, 'amber'), dot(H2, 'H', 's'), dot(O2, 'O', 'e'), dot(M2, 'M', 's'), dot(G2, 'G', 'ne')], 72),
  'M12-ej-nueve': fig('El trapecio amarillo es isósceles: sus lados no paralelos miden AB/2.', (() => {
    const [p, q, s]: P[] = [[36, 10], [10, 56], [90, 56]], ma = mid(q, s), mb = mid(s, p), mc = mid(p, q), d = foot(p, q, s);
    return [fill([mc, mb, ma, d]), seg(p, d, 'muted'), right(p, d, s, 'muted', 3.5), tri(p, q, s), poly([mc, mb, ma, d], 'amber'), tick(mc, d, 1, 'base'), tick(ma, mb, 1, 'base'), dot(d, 'D', 's'), out(mc, 'Mc', s), out(mb, 'Mb', q), dot(ma, 'Ma', 's')];
  })(), 64),
};
