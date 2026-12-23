import { lineCut, mid, type P } from '@/features/visual/geo';
import { along, ang, arrow, dash, dot, fig, fill, grid, line, polar, poly, right, seg, text, tick, tri, type Figures } from './draw';

const A: P = [48, 10], B: P = [18, 50], C: P = [84, 50];
/** Triángulo con base BC y los ángulos de B y C en grados. */
const byAngles = (b: P, c: P, beta: number, gamma: number): [P, P, P] => [lineCut(b, polar(b, 1, beta), c, polar(c, 1, 180 - gamma)), b, c];
const iso: [P, P, P] = [[50, 8], [30, 50], [70, 50]];
// Dos paralelas y una transversal que las corta en Q (arriba) y R (abajo)
const Q: P = [60, 20], R: P = [42, 44], up: P = polar(Q, 14, 53.13), down: P = polar(R, 14, 233.13);
const par = line([18, 20], [84, 20]) + line([18, 44], [84, 44]) + seg(up, down);
// 36-72-72 (ejemplo 5)
const G: [P, P, P] = [[50, 6], [27, 76.8], [73, 76.8]];
const D5: P = [G[0][0] + (G[2][0] - G[0][0]) * 0.618, G[0][1] + (G[2][1] - G[0][1]) * 0.618];

/** M17, lecciones 1 (ángulos y triángulos) y 2 (áreas y Pitágoras). */
export const m17a: Figures = {
  'M17-vertice': fig('Dos semirrectas que salen del vértice. El ángulo es qué tanto se abren.', [ang([80, 40], [24, 40], [70, 8], 'ángulo', 'amber', 14, 28), arrow([24, 40], [84, 40], 'base'), arrow([24, 40], [73.2, 5.8], 'base'), dot([24, 40], 'vértice', 's')], 50),
  'M17-angulo': fig('El ángulo ABC: la letra del medio, B, es el vértice.', [
    ang([80, 50], [22, 50], [66, 14], '', 'amber', 14), arrow([22, 50], [88, 50], 'base'), arrow([22, 50], [76, 5.8], 'base'),
    dot([22, 50], 'B', 'sw', 'amber'), dot([58, 20.5], 'A', 'nw'), dot([68, 50], 'C', 's')]),
  'M17-llano': fig('Llano: media vuelta, una línea recta.', [ang([90, 40], [50, 40], [10, 39.99], '180°', 'amber', 14, 20), seg([10, 40], [90, 40]), dot([50, 40])], 50),
  'M17-recto': fig('Recto: una esquina. Se marca con un cuadrito.', [seg([36, 8], [36, 42]), seg([36, 42], [80, 42]), right([36, 8], [36, 42], [80, 42], 'amber', 8), text([53, 29], '90°', 'amber')], 50),
  'M17-paralelas': fig('r y s son paralelas; t es una transversal.', [par, text([92, 14], 'r'), text([92, 50], 's'), text([75, 8], 't')]),
  'M17-isosceles': fig('Isósceles: los lados con rayita son iguales y los ángulos de la base también.', [
    ang(iso[0], iso[1], iso[2]), ang(iso[0], iso[2], iso[1]), poly(iso), tick(iso[0], iso[1]), tick(iso[0], iso[2])]),
  'M17-equilatero': fig('Equilátero: tres lados iguales y tres ángulos de 60°.', [
    ...[[0, 1, 2], [1, 2, 0], [2, 0, 1]].map(([i, j, k]) => { const t: P[] = [[50, 8], [26, 49.6], [74, 49.6]]; return ang(t[i], t[j], t[k], '60°', 'amber', 7, 12) + tick(t[i], t[j]); }),
    poly([[50, 8], [26, 49.6], [74, 49.6]])]),
  'M17-exterior': fig('Se prolonga BC hasta D: el ángulo verde es exterior.', [
    ang([40, 12], [60, 48], [90, 48], '', 'green', 10), poly([[40, 12], [16, 48], [60, 48]]), dash([60, 48], [90, 48]),
    dot([40, 12], 'A'), dot([16, 48], 'B', 's'), dot([60, 48], 'C', 's'), dot([90, 48], 'D', 's')]),
  'M17-recta-suma': fig('Juntos forman una recta: 130° + 50° = 180°.', [
    ang([90, 46], [50, 46], polar([50, 46], 36, 50), '50°', 'green', 10, 18), ang([10, 46], [50, 46], polar([50, 46], 36, 50), '130°', 'amber', 10, 18),
    seg([10, 46], [90, 46]), seg([50, 46], polar([50, 46], 36, 50)), dot([50, 46])], 54),
  'M17-vuelta-suma': fig('Una vuelta completa: 150° + 120° + 90° = 360°.', [
    ...([[0, 90, '90°', 'red'], [90, 210, '120°', 'green'], [210, 360, '150°', 'amber']] as const).map(([a, b, l, t]) => ang(polar([50, 27], 9, a), [50, 27], polar([50, 27], 9, b), l, t, 7, 14)),
    ...[0, 90, 210].map((d) => seg([50, 27], polar([50, 27], 24, d))), dot([50, 27])], 54),
  'M17-opuestos': fig('Opuestos por el vértice: los del mismo color son iguales.', [
    ang([90, 12], [50, 30], [90, 48], '', 'amber', 10), ang([10, 12], [50, 30], [10, 48], '', 'amber', 10),
    ang([10, 12], [50, 30], [90, 12], '', 'green', 7), ang([10, 48], [50, 30], [90, 48], '', 'green', 7), seg([12, 12.9], [88, 47.1]), seg([12, 47.1], [88, 12.9])]),
  'M17-alternos': fig('Alternos: los rincones de una Z. Son iguales.', [
    par, ang([18, 20], Q, R, '', 'amber', 9), ang([84, 44], R, Q, '', 'amber', 9),
    seg([24, 20], Q, 'amber'), seg(Q, R, 'amber'), seg(R, [78, 44], 'amber')]),
  'M17-correspondientes': fig('Correspondientes: la misma esquina en cada cruce, como en una F. Son iguales.', [
    par, ang([84, 20], Q, R, '', 'green', 9), ang([84, 44], R, down, '', 'green', 9),
    seg(Q, [84, 20], 'green'), seg(R, [84, 44], 'green'), seg(Q, down, 'green')]),
  'M17-exterior-suma': fig('El exterior de C junta los otros dos: 70° + 50° = 120°.', (() => {
    const [a, b, c] = byAngles([22, 50], [60, 50], 70, 60);
    return [ang(b, a, c, '50°', 'red', 8, 15), ang(a, b, c, '70°', 'amber', 7, 13), ang(a, c, [92, 50], '120°', 'green', 8, 15),
      poly([a, b, c]), dash(c, [92, 50]), dot(a, 'A', 'ne'), dot(b, 'B', 's'), dot(c, 'C', 's')];
  })()),
  'M17-suma-paralela': fig('La paralela por A copia ahí los ángulos de B y de C: los tres forman una recta.', [
    ang([6, 12], [48, 12], B, '', 'amber', 9), ang([94, 12], [48, 12], C, '', 'green', 9), ang(B, [48, 12], C, '', 'red', 7),
    ang([48, 12], B, C, '', 'amber', 9), ang([48, 12], C, B, '', 'green', 9), dash([6, 12], [94, 12]), tri([48, 12], B, C)]),
  'M17-ej2': fig('AB = AC, así que los ángulos de abajo son iguales.', [
    ang([35, 50], [50, 8.8], [65, 50], '40°', 'green', 9, 15), ang([50, 8.8], [35, 50], [65, 50], '?', 'amber', 6, 10), ang([50, 8.8], [65, 50], [35, 50], '?', 'amber', 6, 10),
    tick([50, 8.8], [35, 50]), tick([50, 8.8], [65, 50]), tri([50, 8.8], [35, 50], [65, 50])]),
  'M17-ej3': fig('El ángulo verde es el exterior en C.', (() => {
    const [t, b, c] = byAngles([32, 66], [57, 66], 75, 70);
    return [ang(b, t, c, '35°', 'amber', 10, 17), ang(t, b, c, '?', 'red', 7, 12), ang(t, c, [90, 66], '110°', 'green', 8, 15),
      poly([t, b, c]), dash(c, [90, 66]), dot(t, 'A', 'e'), dot(b, 'B', 's'), dot(c, 'C', 's'), dot([90, 66], 'D', 's')];
  })(), 76),
  'M17-ej4': fig('La recta punteada por P parte el ángulo en dos partes: 30° y 45°.', (() => {
    const p: P = [28, 30], a: P = [28 + 20 / Math.tan(Math.PI / 6), 10], b: P = [47, 49];
    return [ang(a, p, [90, 30], '30°', 'amber', 14, 21), ang(b, p, [90, 30], '45°', 'green', 9, 16), ang(p, a, [10, 10], '30°', 'amber', 14, 21), ang(p, b, [10, 49], '45°', 'green', 7, 13),
      seg([8, 10], [92, 10]), seg([8, 49], [92, 49]), dash([8, 30], [92, 30]), seg(p, a), seg(p, b), dot(p, 'P', 'w'), dot(a, 'A'), dot(b, 'B', 's'), text([95, 10], 'r'), text([95, 49], 's')];
  })()),
  'M17-ej5': fig('Las tres rayitas marcan BD = BC = AD.', [
    ang(G[1], G[0], G[2], 'x', 'amber', 9, 14), ang(G[0], G[1], D5, 'x', 'amber', 11, 16), ang(G[1], G[2], G[0], '2x', 'green', 6, 11), ang(G[1], D5, G[2], '2x', 'green', 6, 11),
    poly(G), seg(G[1], D5), tick(G[0], D5), tick(G[1], D5), tick(G[1], G[2]), dot(G[0], 'A', 'w'), dot(G[1], 'B', 'w'), dot(G[2], 'C', 'e'), dot(D5, 'D', 'e')], 82),
  'M17-try1': fig('BI y CI parten en dos los ángulos de B y de C.', (() => {
    const I: P = [48.5, 33.8];
    return [ang(A, B, I, '', 'amber', 9), ang(I, B, C, '', 'amber', 11), ang(A, C, I, '', 'green', 9), ang(I, C, B, '', 'green', 11), ang(B, I, C, '?', 'red', 5, 10),
      tri(A, B, C), seg(B, I), seg(C, I), dot(I, 'I')];
  })()),

  // Lección 2
  'M17-area': fig('Un rectángulo de 3 × 4: caben 12 cuadritos.', [grid([22, 6], 14, ['aaaa', 'aaaa', 'aaaa'])], 54),
  'M17-altura': fig('La altura cae en perpendicular sobre la base.', [seg([40, 8], [40, 46], 'amber'), right([40, 8], [40, 46], [80, 46]), poly([[40, 8], [16, 46], [84, 46]]), text([51, 34], 'altura', 'amber'), text([50, 52], 'base')], 56),
  'M17-altura-fuera': fig('A veces cae afuera: se mide hasta la recta de la base.', [dash([52, 46], [82, 46]), seg([82, 8], [82, 46], 'amber'), right([82, 8], [82, 46], [52, 46]), poly([[82, 8], [14, 46], [52, 46]]), text([33, 52], 'base')], 56),
  'M17-rectangulo': fig('La hipotenusa está enfrente del ángulo recto.', [right([26, 8], [26, 46], [84, 46]), seg([26, 8], [26, 46]), seg([26, 46], [84, 46]), seg([26, 8], [84, 46], 'amber'), text([13, 28], 'cateto'), text([54, 52], 'cateto'), text([70, 22], 'hipotenusa', 'amber')], 56),
  'M17-paralelogramo-area': fig('Paralelogramo: el triángulo que sobra a un lado llena el hueco del otro.', [fill([[34, 10], [16, 44], [34, 44]]), fill([[84, 10], [66, 44], [84, 44]], 'green'), poly([[34, 10], [84, 10], [66, 44], [16, 44]]), dash([34, 10], [34, 44], 'amber'), dash([66, 44], [84, 44]), dash([84, 10], [84, 44]), text([49, 28], 'altura', 'amber'), text([42, 50], 'base')], 54),
  'M17-trapecio-area': fig('Trapecio: base mayor abajo, base menor arriba.', [poly([[36, 12], [66, 12], [88, 44], [14, 44]]), seg([36, 12], [36, 44], 'amber'), right([36, 12], [36, 44], [88, 44]), text([51, 29], 'altura', 'amber'), text([51, 6], 'base menor'), text([51, 50], 'base mayor')], 54),
  'M17-pitagoras': fig('El cuadrado grande (25) mide lo mismo que los otros dos juntos (9 + 16).', (() => {
    const k = 6.2, c: P = [38, 44], a: P = [38, 44 - 3 * k], b: P = [38 + 4 * k, 44];
    const u: P = [3 * k, -4 * k], a2: P = [a[0] + u[0], a[1] + u[1]], b2: P = [b[0] + u[0], b[1] + u[1]];
    return [fill([a, b, b2, a2]), fill([c, a, [c[0] - 3 * k, a[1]], [c[0] - 3 * k, c[1]]], 'green'), fill([c, b, [b[0], c[1] + 4 * k], [c[0], c[1] + 4 * k]], 'red'),
      poly([a, b, b2, a2], 'amber'), poly([c, a, [c[0] - 3 * k, a[1]], [c[0] - 3 * k, c[1]]], 'green'), poly([c, b, [b[0], c[1] + 4 * k], [c[0], c[1] + 4 * k]], 'red'), poly([a, b, c]), right(a, c, b, 'base', 3.5),
      text([28.7, 34.7], '9', 'green'), text([50.4, 56.4], '16', 'red'), text([59.7, 22.3], '25', 'amber')];
  })(), 72),
  'M17-pitagoras-prueba': fig('Un cuadrado de lado a + b: cuatro triángulos iguales y, en medio, un cuadrado de lado c.', (() => {
    const o: P = [22, 4], s = 56, a = 20, q: P[] = [[a, 0], [s, a], [s - a, s], [0, s - a]].map(([x, y]) => [o[0] + x, o[1] + y]);
    const k: P[] = [o, [o[0] + s, o[1]], [o[0] + s, o[1] + s], [o[0], o[1] + s]];
    return [fill(q), poly(k), poly(q, 'amber'), along(k[0], q[0], 'b', 4.5), along(q[0], k[1], 'a', 4.5), along(k[0], q[3], 'a', 5), along(q[3], k[3], 'b', 5), along(q[3], q[0], 'c', 5, 'amber'), text([50, 32], 'c²', 'amber')];
  })(), 66),
  'M17-misma-altura': fig('Los dos triángulos comparten la altura h.', [fill([[40, 8], [14, 46], [42, 46]]), fill([[40, 8], [42, 46], [84, 46]], 'green'), poly([[40, 8], [14, 46], [84, 46]]), seg([40, 8], [42, 46]), dash([40, 8], [40, 46]), dot([40, 8], 'A', 'w'), dot([14, 46], 'B', 'w'), dot([42, 46], 'D', 's'), dot([84, 46], 'C', 'e'), text([28, 51], '2', 'amber'), text([63, 51], '3', 'green'), text([36, 32], 'h', 'muted')], 56),
  'M17-ej-altura': fig('La altura parte la base en 6 y 6 y deja dos triángulos rectángulos.', [fill([[50, 8], [50, 48], [80, 48]]), poly([[50, 8], [20, 48], [80, 48]]), dash([50, 8], [50, 48], 'amber'), right([50, 8], [50, 48], [80, 48]), text([29, 26], '10'), text([71, 26], '10'), text([35, 53], '6'), text([65, 53], '6'), text([46, 32], 'h', 'amber')], 58),
  'M17-ej-restar': fig('Lo que buscamos (amarillo) es el cuadrado menos los tres triángulos de las esquinas.', (() => {
    const a: P = [24, 6], b: P = [76, 6], c: P = [76, 58], d: P = [24, 58], m = mid(b, c), k = mid(c, d);
    return [fill([a, m, k]), poly([a, b, c, d]), poly([a, m, k], 'amber'), dot(a, 'A', 'w'), dot(b, 'B', 'e'), dot(c, 'C', 'e'), dot(d, 'D', 'w'), dot(m, 'M', 'e'), dot(k, 'N', 's'), text([58, 14], '9'), text([68, 51], '4,5'), text([33, 46], '9')];
  })(), 68),
  'M17-ej-heron': fig('Los lados 13, 14 y 15, con la altura sobre el 14.', (() => {
    const t: P = [42, 5], b: P = [22, 53], c: P = [78, 53];
    return [seg(t, [42, 53], 'amber'), right(t, [42, 53], c), poly([t, b, c]), text([26, 27], '13'), text([66, 27], '15'), text([50, 58], '14'), text([46, 36], 'h', 'amber')];
  })(), 63),
  'M17-try2': fig('La diagonal es la hipotenusa de los dos triángulos.', [fill([[20, 10], [20, 40], [92, 40]]), poly([[20, 10], [92, 10], [92, 40], [20, 40]]), seg([20, 10], [92, 40], 'amber'), right([20, 10], [20, 40], [92, 40]), text([14, 25], '5'), text([60, 20], '13', 'amber'), text([56, 46], '?')], 50),
};
