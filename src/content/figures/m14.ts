import { add, dist, foot, lineCut, mid, mul, ortho, sub, type P } from '@/features/visual/geo';
import { ang, arc, arrow, circle, dash, dot, fig, fill, line, out, polar, poly, right, seg, text, tri, type Figures } from './draw';

const O: P = [50, 34], U = 26, on = (d: number, r = U) => polar(O, r, d);
const axes = (o: P = O, w = 40, h = 30) => seg([o[0] - w, o[1]], [o[0] + w, o[1]], 'muted') + seg([o[0], o[1] - h], [o[0], o[1] + h], 'muted');
const unitC = circle(O, U, 'muted');
const [A, B, C]: P[] = [[40, 8], [14, 52], [86, 52]];
const to = (a: P, b: P, t: number): P => add(a, mul(sub(b, a), t));

/** M14: números complejos, geometría con complejos, baricéntricas y De Moivre. */
export const m14: Figures = {
  'M14-complejo': fig('z = 3 + 4i es el punto (3, 4). Su módulo es la distancia al origen, 5; θ es su argumento.', (() => {
    const o: P = [26, 56], z: P = [59, 12];
    return [ang([90, 56], o, z, 'θ', 'green', 10, 15), axes(o, 60, 50), seg([26, 56], [59, 56], 'base'), dash([59, 56], z), arrow(o, z), dot(z, 'z', 'ne', 'amber'), text([42, 62], '3'), text([64, 36], '4'), text([37, 31], '5', 'amber')];
  })(), 66),
  'M14-conjugado': fig('El conjugado es el reflejo en el eje horizontal.', [axes([30, 32], 50, 28), arrow([30, 32], [74, 10]), arrow([30, 32], [74, 54], 'green'), dash([74, 10], [74, 54]), dot([74, 10], 'z', 'n', 'amber'), dot([74, 54], 'conjugado', 's', 'green')], 68),
  'M14-girar': fig('Multiplicar por i gira 90°: 3 + 4i va a −4 + 3i.', (() => {
    const o: P = [52, 54], z: P = [52 + 27, 54 - 36], w: P = [52 - 36, 54 - 27];
    return [axes(o, 44, 46), arrow(o, z), arrow(o, w, 'green'), right(z, o, w, 'base'), arc(o, 20, 62, 128, 'muted'), text([84, 13], '3 + 4i', 'amber'), text([18, 21], '−4 + 3i', 'green')];
  })(), 62),
  'M14-raices': fig('Las 5 raíces quintas de 1: un pentágono regular en la circunferencia de radio 1.', [axes(), unitC, poly([0, 1, 2, 3, 4].map((k) => on(72 * k)), 'amber'), ang(on(0), O, on(72), '72°', 'green', 7, 14), seg(O, on(72), 'green'), ...['1', 'ω', 'ω²', 'ω³', 'ω⁴'].map((s, k) => out(on(72 * k), s, [k ? 50 : 45, k ? 34 : 40], 'amber', 5.5))], 68),
  'M14-ej-cuadrados': fig('Girar 90° alrededor de A lleva un segmento sobre el otro: BG y CE son iguales y perpendiculares.', (() => {
    const a: P = [48, 34], b: P = [34, 62], c: P = [70, 56], t = (p: P, s: number): P => { const d = sub(p, a); return [a[0] - s * d[1], a[1] + s * d[0]]; };
    const e = t(b, 1), g = t(c, -1), d = add(e, sub(b, a)), f = add(g, sub(c, a));
    return [fill([a, b, d, e], 'muted'), fill([a, c, f, g], 'muted'), poly([a, b, d, e]), poly([a, c, f, g]), seg(b, c), seg(b, g, 'amber'), seg(c, e, 'green'), dot(a, 'A', 'n'), dot(b, 'B', 's'), dot(c, 'C', 's'), dot(e, 'E', 'nw'), dot(g, 'G', 'n'), dot(d, 'D', 's'), dot(f, 'F', 'e')];
  })(), 72),

  // Lección 2
  'M14-unitaria': fig('En la circunferencia de radio 1, el conjugado de a es 1/a.', [axes(), unitC, seg(O, on(50), 'amber'), seg(O, on(-50), 'green'), dash(on(50), on(-50)), out(on(50), 'a', O, 'amber'), text(on(-46, 33), '1/a', 'green'), dot(on(-50), '', 'n', 'green')], 68),
  'M14-alineados': fig('Alineados: visto desde u, w y z quedan en la misma dirección. El cociente es real.', [line([16, 44], [84, 16], 'muted', 4), arrow([16, 44], [50, 30], 'green'), arrow([50, 30], [80, 17.6]), dot([16, 44], 'u', 's'), dot([50, 30], 'w', 'n', 'green'), dot([80, 17.6], 'z', 'n', 'amber')], 54),
  'M14-pie': fig('El pie de la perpendicular desde p a la cuerda ab.', (() => {
    const a = on(200), b = on(330), p = on(75, 14), f = foot(p, a, b);
    return [unitC, seg(a, b), seg(p, f, 'amber'), right(p, f, b), out(a, 'a', O), out(b, 'b', O), dot(p, 'p', 'n'), dot(f, 'pie', 's', 'amber')];
  })(), 66),
  'M14-ej-simson': fig('Los tres pies de las perpendiculares desde P quedan en una recta.', (() => {
    const o: P = [50, 40], q = (d: number) => polar(o, 28, d), a = q(135), b = q(205), c = q(335), p = q(55), x = foot(p, b, c), y = foot(p, c, a), z = foot(p, a, b);
    return [circle(o, 28, 'muted'), tri(a, b, c), dash(a, z), ...[x, y, z].map((f) => dash(p, f, 'green')), line(x, z, 'amber', 6), out(p, 'P', o, 'green'), dot(x, '', 'n', 'amber'), dot(y, '', 'n', 'amber'), dot(z, '', 'n', 'amber')];
  })(), 76),
  'M14-ej-apolonio': fig('Apolonio: todos los puntos z que están el doble de lejos de p que de q forman una circunferencia.', (() => {
    const p: P = [10, 34], u = 13, q: P = [10 + 3 * u, 34], c: P = [10 + 4 * u, 34], z = polar(c, 2 * u, 70);
    return [circle(c, 2 * u, 'amber'), seg(p, [92, 34], 'muted'), seg(p, z, 'green'), seg(q, z, 'red'), dot(p, 'p', 's'), dot(q, 'q', 's'), dot(z, 'z', 'n'), dot([10 + 2 * u, 34], '', 'n', 'amber'), dot([10 + 6 * u, 34], '', 'n', 'amber'), text([38, 17], '2d', 'green'), text([59, 23], 'd', 'red')];
  })(), 66),
  'M14-ej-perpendiculares': fig('Las cuerdas AB y CD son perpendiculares.', (() => {
    const a = on(160), b = on(10), c = on(120), d = on(230), x = lineCut(a, b, c, d);
    return [unitC, seg(a, b, 'amber'), seg(c, d, 'green'), right(b, x, c, 'base'), out(a, 'A', O), out(b, 'B', O), out(c, 'C', O), out(d, 'D', O)];
  })(), 66),

  // Lección 3
  'M14-pesos': fig('u es la parte del área que está enfrente de A (amarilla), v la de B (verde) y w la de C (roja).', (() => {
    const p: P = [46, 34];
    return [fill([p, B, C]), fill([p, C, A], 'green'), fill([p, A, B], 'red'), tri(A, B, C), ...[A, B, C].map((x) => seg(p, x)), dot(p, 'P', 'n'), text([48, 46], 'u', 'amber'), text([58, 34], 'v', 'green'), text([34, 36], 'w', 'red')];
  })(), 62),
  'M14-ceviana': fig('Ceviana: va de un vértice a un punto D del lado de enfrente.', [tri(A, B, C), seg(A, to(B, C, 0.4), 'amber'), dot(to(B, C, 0.4), 'D', 's', 'amber')], 62),
  'M14-lado': fig('D está a 1/3 de B: el vértice más cercano pesa más. D = (0 : 2 : 1).', [tri(A, B, C), dot(to(B, C, 1 / 3), 'D', 'n', 'amber'), dot(to(B, C, 2 / 3)), text([26, 58], '1', 'amber'), text([62, 58], '2', 'amber')], 62),
  'M14-ej-septimo': fig('El triángulo del centro es 1/7 del grande.', (() => {
    const [a, b, c]: P[] = [[44, 10], [10, 64], [90, 64]], d = to(b, c, 1 / 3), e = to(c, a, 1 / 3), f = to(a, b, 1 / 3), x = lineCut(a, d, b, e), y = lineCut(b, e, c, f), z = lineCut(c, f, a, d);
    return [fill([x, y, z]), tri(a, b, c), seg(a, d), seg(b, e), seg(c, f), poly([x, y, z], 'amber'), dot(d, 'D', 's'), dot(e, 'E', 'e'), dot(f, 'F', 'w')];
  })(), 72),
  'M14-ej-nagel': fig('En la recta de N a I, el baricentro G está a un tercio del camino desde I.', (() => {
    const n: P = [14, 40], i: P = [86, 16], g = to(i, n, 1 / 3);
    return [seg(n, i, 'muted'), dot(n, 'N', 's'), dot(i, 'I', 's'), dot(g, 'G', 's', 'amber'), text([38, 26], '2'), text([73, 14.5], '1')];
  })(), 52),
  'M14-ej-tangentes': fig('La recta PQ que une los puntos de tangencia pasa por H.', (() => {
    const a: P = [42, 10], b: P = [22, 66], c: P = [78, 66], m = mid(b, c), r = 28, d = dist(a, m), g = (Math.acos(r / d) * 180) / Math.PI, t = (Math.atan2(m[1] - a[1], a[0] - m[0]) * 180) / Math.PI, p = polar(m, r, t + g), q = polar(m, r, t - g);
    return [arc(m, r, 0, 180, 'muted'), poly([a, b, c]), seg(a, p, 'green'), seg(a, q, 'green'), line(p, q, 'amber', 4), dot(a, 'A', 'n'), dot(b, 'B', 's'), dot(c, 'C', 's'), dot(p, 'P', 'w'), dot(q, 'Q', 'e'), dot(ortho(a, b, c), 'H', 's', 'red')];
  })(), 76),

  // Lección 4
  'M14-potencias': fig('Potencias de un número de módulo 1 y ángulo 20°: cada una gira otros 20°. La novena llega a −1.', [axes(), unitC, ...Array.from({ length: 9 }, (_, k) => seg(O, on(20 * (k + 1)), k ? 'muted' : 'amber') + dot(on(20 * (k + 1)), '', 'n', k === 8 ? 'red' : 'amber')), text(on(20, 32), 'z', 'amber'), text(on(40, 32), 'z²', 'amber'), text([18, 30], 'z⁹', 'red')], 66),
  'M14-ej-cubicas': fig('Las tres soluciones están a distancia 2 del origen, separadas 120°.', [axes(), unitC, poly([30, 150, 270].map((d) => on(d)), 'amber'), ...[30, 150, 270].map((d) => dash(O, on(d))), out(on(30), '30°', O, 'amber', 7), out(on(150), '150°', O, 'amber', 8), dot(on(270), '270°', 'se', 'amber')], 68),
};
