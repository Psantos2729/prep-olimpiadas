import { lineCut, mid, type P } from '@/features/visual/geo';
import { ang, arc, arrow, circle, dash, dot, fig, fill, line, polar, poly, right, seg, text, tick, type Figures } from './draw';

/** Polígono regular de `n` lados; el primer vértice queda a `from` grados. */
const regular = (c: P, r: number, n: number, from = 90): P[] => Array.from({ length: n }, (_, i) => polar(c, r, from + (i * 360) / n));
const O: P = [50, 30], on = (d: number, r = 24) => polar(O, r, d);
const pent: P[] = [[50, 5], [82, 24], [70, 55], [30, 55], [18, 24]];
const hex = regular([50, 32], 20, 6, 60), star = regular([50, 33], 27, 5);
const PA: P[] = [[20, 48], [68, 48], [82, 14], [34, 14]]; // paralelogramo de la regla 4
const PQ: P[] = [[26, 54], [54, 54], [54 + 17.1, 7], [26 + 17.1, 7]]; // ejemplo 4: 70° en A
const PE = lineCut(PQ[0], polar(PQ[0], 10, 35), PQ[1], PQ[2]);
const flag = (p: P, k = 1): P[] => [p, [p[0], p[1] - 22], [p[0] + 14 * k, p[1] - 16], [p[0], p[1] - 10]];

/** M17, lecciones 3 (polígonos y estrellas) y 4 (círculo y simetrías). */
export const m17b: Figures = {
  'M17-convexo': fig('Convexo: sin entradas.', [fill(pent), poly(pent)]),
  'M17-no-convexo': fig('No convexo: la flecha roja señala una entrada.', [fill([pent[0], pent[1], pent[2], [48, 34], pent[3], pent[4]]), poly([pent[0], pent[1], pent[2], [48, 34], pent[3], pent[4]]), arrow([48, 54], [48, 38], 'red')]),
  'M17-regular': fig('Regular: lados iguales y ángulos iguales.', [...hex.map((p, i) => ang(hex[(i + 5) % 6], p, hex[(i + 1) % 6], '', 'amber', 5) + tick(p, hex[(i + 1) % 6])), poly(hex)], 64),
  'M17-diagonal': fig('Una diagonal (amarilla) une vértices que no son vecinos.', [poly(pent), seg(pent[0], pent[2], 'amber'), dot(pent[0]), dot(pent[2])]),
  'M17-exterior-poligono': fig('Se prolonga un lado: el ángulo verde es el exterior.', (() => {
    const e: P = [94, 55];
    return [ang(e, pent[2], pent[1], '', 'green', 9), ang(pent[1], pent[2], pent[3], '', 'amber', 6), poly(pent), dash(pent[2], e), text([88, 45], 'exterior', 'green'), text([56, 45], 'interior', 'amber')];
  })()),
  'M17-paralelogramo': fig('Paralelogramo: los lados de enfrente son paralelos.', [poly([[24, 44], [66, 44], [80, 14], [38, 14]])], 50),
  'M17-rombo': fig('Rombo: además, los cuatro lados son iguales.', [poly([[50, 6], [76, 27], [50, 48], [24, 27]]), ...[0, 1, 2, 3].map((i) => { const r: P[] = [[50, 6], [76, 27], [50, 48], [24, 27]]; return tick(r[i], r[(i + 1) % 4]); })], 54),
  'M17-trapecio': fig('Trapecio: solo los lados amarillos son paralelos.', [poly([[38, 12], [66, 12], [84, 44], [16, 44]]), seg([38, 12], [66, 12], 'amber'), seg([16, 44], [84, 44], 'amber')], 50),
  'M17-vuelta-poligono': fig('Al recorrer el borde giras un poco en cada esquina (verde). Al terminar diste una vuelta: 360°.', (() => {
    const p = regular([50, 32], 19, 5);
    return p.map((v, i) => { const a = p[(i + 4) % 5], b = p[(i + 1) % 5], u: P = [v[0] + (v[0] - a[0]) * 0.6, v[1] + (v[1] - a[1]) * 0.6]; return ang(u, v, b, '', 'green', 7) + dash(v, u) + seg(v, b); });
  })(), 64),
  'M17-paralelogramo-reglas': fig('Mismo color, mismo ángulo. Las diagonales se parten a la mitad.', [
    ang(PA[1], PA[0], PA[3], '', 'amber', 7), ang(PA[1], PA[2], PA[3], '', 'amber', 7), ang(PA[0], PA[1], PA[2], '', 'green', 6), ang(PA[2], PA[3], PA[0], '', 'green', 6),
    poly(PA), seg(PA[0], PA[2], 'muted'), seg(PA[1], PA[3], 'muted'),
    ...[0, 2].map((i) => tick(PA[i], mid(PA[0], PA[2]), 1, 'base')), ...[1, 3].map((i) => tick(PA[i], mid(PA[1], PA[3]), 2, 'base')), dot(mid(PA[0], PA[2]))]),
  'M17-pentagono-triangulos': fig('Dos diagonales desde un vértice: tres triángulos.', [fill([pent[0], pent[4], pent[3]]), fill([pent[0], pent[3], pent[2]], 'green'), fill([pent[0], pent[2], pent[1]], 'red'), poly(pent), seg(pent[0], pent[2]), seg(pent[0], pent[3]), dot(pent[0]), text([32, 29], '180°', 'amber'), text([50, 42], '180°', 'green'), text([68, 29], '180°', 'red')]),
  'M17-diagonales-vertice': fig('En un hexágono, de cada vértice salen 6 − 3 = 3 diagonales.', [poly(hex), ...[2, 3, 4].map((i) => seg(hex[0], hex[i], 'amber')), ...hex.map((p, i) => dot(p, '', 'n', i === 0 ? 'amber' : i === 1 || i === 5 ? 'red' : 'base')), text([85, 15], 'vecinos', 'red')], 60),
  'M17-interior-exterior': fig('Interior y exterior juntos forman una recta: 156° + 24° = 180°.', (() => {
    const v: P = [52, 46], a = polar(v, 40, 24);
    return [ang([14, 46], v, a, '156°', 'amber', 9, 17), ang([94, 46], v, a, '', 'green', 22), text([83, 39], '24°', 'green'), seg([12, 46], v), seg(v, a), dash(v, [94, 46]), dot(v)];
  })(), 52),
  'M17-ej-bisectriz': fig('AE parte en dos el ángulo de 70°.', [
    ang(PQ[1], PQ[0], PE, '35°', 'amber', 9, 16), ang(PE, PQ[0], PQ[3], '35°', 'amber', 11, 18), ang(PQ[0], PQ[1], PE, '110°', 'green', 5, 10), ang(PQ[0], PE, PQ[1], '?', 'red', 8, 13),
    poly(PQ), seg(PQ[0], PE, 'amber'), dot(PQ[0], 'A', 's'), dot(PQ[1], 'B', 's'), dot(PQ[2], 'C', 'e'), dot(PQ[3], 'D', 'w'), dot(PE, 'E', 'e')], 63),
  'M17-estrella': fig('En el triángulo amarillo con punta A, los otros dos ángulos valen B + D y C + E.', (() => {
    const [a, b, c, d, e] = star, x = lineCut(a, c, b, e), y = lineCut(a, d, b, e);
    return [fill([a, x, y]), poly([a, c, e, b, d]), poly([a, x, y], 'amber'), ang(a, x, y, '', 'green', 5), ang(a, y, x, '', 'red', 5),
      dot(a, 'A', 'e'), dot(b, 'B', 'w'), dot(c, 'C', 'w'), dot(d, 'D', 'e'), dot(e, 'E', 'e')];
  })(), 62),
  'M17-octogono': fig('El octógono: el exterior (verde) es 360° ÷ 8.', (() => {
    const p = regular([50, 30], 25, 8, 22.5), v = p[6], w = p[7], u: P = [v[0] + 24, v[1]];
    return [ang(u, v, w, '', 'green', 10), poly(p), dash(v, u), text([84, 50], '?', 'green'), dot(v)];
  })()),

  // Lección 4
  'M17-circulo': fig('Radio: del centro al borde. Diámetro: de lado a lado por el centro. Cuerda: une dos puntos del borde.', [
    circle(O, 24), seg(O, on(50), 'amber'), seg(on(180), on(0), 'green'), seg(on(215), on(325), 'red'), dot(O, 'O', 'nw'), text([64, 25], 'radio', 'amber'), text([40, 35], 'diámetro', 'green'), text([50, 49], 'cuerda', 'red')]),
  'M17-arco': fig('Arco: el pedazo amarillo entre A y B.', [circle(O, 24, 'muted'), arc(O, 24, 20, 110), dot(on(20), 'A', 'e'), dot(on(110), 'B', 'nw')]),
  'M17-central': fig('Central: vértice en el centro.', [ang(on(215), O, on(325), '', 'amber', 8), circle(O, 24), seg(O, on(215), 'amber'), seg(O, on(325), 'amber'), dot(O, 'O')]),
  'M17-inscrito': fig('Inscrito: vértice en el borde.', [ang(on(215), on(100), on(325), '', 'green', 9), circle(O, 24), seg(on(100), on(215), 'green'), seg(on(100), on(325), 'green'), dot(on(100)), dot(O, 'O', 'e')]),
  'M17-tangente': fig('La tangente toca un solo punto, y ahí forma 90° con el radio.', [circle([40, 30], 22), seg([40, 30], [62, 30]), line([62, 8], [62, 52], 'amber', 3), right([40, 30], [62, 30], [62, 8]), dot([40, 30], 'O', 'w'), dot([62, 30], 'T', 'e')]),
  'M17-reflexion': fig('Reflexión: como un espejo.', [dash([50, 4], [50, 52]), fill(flag([28, 44]), 'muted'), poly(flag([28, 44])), fill(flag([72, 44], -1)), poly(flag([72, 44], -1), 'amber'), seg([28, 48], [50, 48], 'muted'), seg([50, 48], [72, 48], 'muted'), tick([28, 48], [50, 48]), tick([50, 48], [72, 48])], 56),
  'M17-rotacion': fig('Rotación: girar alrededor de un punto.', (() => {
    const c: P = [36, 48], f = flag([36, 44]), g = f.map(([x, y]): P => [c[0] - (y - c[1]), c[1] + (x - c[0])]);
    return [fill(f, 'muted'), poly(f), fill(g), poly(g, 'amber'), arc(c, 32, 22, 62, 'muted'), arrow(polar(c, 32, 26), polar(c, 32, 14), 'muted'), dot(c, 'O', 'w')];
  })(), 68),
  'M17-traslacion': fig('Traslación: deslizar.', [fill(flag([18, 44]), 'muted'), poly(flag([18, 44])), fill(flag([66, 34])), poly(flag([66, 34]), 'amber'), arrow([36, 34], [60, 29], 'muted')], 56),
  'M17-mitad': fig('Los dos ángulos miran el mismo arco: el de arriba (40°) es la mitad del central (80°).', [
    ang(on(230), O, on(310), '80°', 'amber', 6, 13), ang(on(230), on(100), on(310), '40°', 'green', 6, 11), circle(O, 24, 'muted'), arc(O, 24, 230, 310, 'red'),
    seg(O, on(230), 'amber'), seg(O, on(310), 'amber'), seg(on(100), on(230), 'green'), seg(on(100), on(310), 'green'), dot(O, 'O', 'n'), dot(on(100))]),
  'M17-semicirculo': fig('Los lados llegan a las puntas de un diámetro: 90° siempre, sin importar dónde esté C.', [
    circle(O, 24), seg(on(180), on(0), 'amber'), poly([on(180), on(65), on(0)]), right(on(180), on(65), on(0)), dash(on(180), on(125)), dash(on(125), on(0)), dot(on(180), 'A', 'w'), dot(on(0), 'B', 'e'), dot(on(65), 'C', 'ne'), dot(O, 'O', 's')]),
  'M17-inscrito-prueba': fig('OA y OB son radios: el triángulo OAB es isósceles.', [
    ang(on(120), on(180), on(0), 'x', 'amber', 7, 11), ang(on(180), on(120), O, 'x', 'amber', 6, 10), ang(on(120), O, on(0), '2x', 'green', 6, 12), circle(O, 24), seg(on(180), on(0)), seg(on(180), on(120)), seg(O, on(120)),
    tick(on(180), O), tick(O, on(120)), dot(on(180), 'A', 'w'), dot(on(120), 'B', 'nw'), dot(on(0), 'C', 'e'), dot(O, 'O', 's')]),
  'M17-ej-diametro': fig('AB es diámetro, así que el ángulo en C es recto.', (() => {
    const a = on(180), b = on(0), c = on(180 - 2 * 53.13);
    return [circle(O, 24), poly([a, b, c]), right(a, c, b), dot(a, 'A', 'w'), dot(b, 'B', 'e'), dot(c, 'C', 'n'), text([39, 16], '6'), text([64, 23], '?', 'amber'), text([50, 35], '10')];
  })()),
  'M17-ej-sombreada': fig('Buscamos lo amarillo: el cuadrado sin los cuatro cuartos de círculo.', (() => {
    const k: [P, number][] = [[[26, 54], 0], [[74, 54], 90], [[74, 6], 180], [[26, 6], 270]];
    return [`<path class="fg-amber fg-area" d="M50 6A24 24 0 0 0 74 30A24 24 0 0 0 50 54A24 24 0 0 0 26 30A24 24 0 0 0 50 6Z"/>`, ...k.map(([c, d]) => arc(c, 24, d, d + 90, 'base')), poly(k.map(([c]) => c)), text([38, 58.5], '2'), text([62, 58.5], '2')];
  })(), 63),
  'M17-ej-tangente': fig('El radio OT y la tangente forman 90°.', (() => {
    const o: P = [28, 32], r = 22, p: P = [28 + (r * 13) / 5, 32], t = polar(o, r, (Math.acos(5 / 13) * 180) / Math.PI);
    return [circle(o, r), seg(o, p), seg(o, t), seg(t, p, 'amber'), right(o, t, p), dot(o, 'O', 'w'), dot(p, 'P', 'e'), dot(t, 'T', 'ne'), text([28.5, 20], '5'), text([62, 37], '13'), text([64, 18], '?', 'amber')];
  })()),
  'M17-ej-rio': fig('B′ es el reflejo de B. La recta de A a B′ cruza el río en el mejor punto R.', (() => {
    const k = 6.4, a: P = [30, 34 - 3 * k], b: P = [30 + 6 * k, 34 - 5 * k], b2: P = [b[0], 34 + 5 * k], r = lineCut(a, b2, [0, 34], [1, 34]);
    return [seg([8, 34], [92, 34], 'muted'), text([14, 38.5], 'río', 'muted'), dash([30, 34], a), dash(b, b2), seg(a, r, 'amber'), seg(r, b, 'amber'), seg(r, b2, 'green'), dot(a, 'A', 'w'), dot(b, 'B', 'e'), dot(b2, 'B′', 'e'), dot(r, 'R', 'sw', 'amber'), text([26, 25], '3'), text([73, 18], '5'), text([73, 50], '5')];
  })(), 70),
  'M17-try4': fig('Los dos ángulos miran el mismo arco AB.', [ang(on(205), O, on(335), '130°', 'amber', 6, 13), ang(on(205), on(75), on(335), '?', 'green', 8, 13), circle(O, 24), seg(O, on(205), 'amber'), seg(O, on(335), 'amber'), seg(on(75), on(205), 'green'), seg(on(75), on(335), 'green'), dot(O, 'O', 'nw'), dot(on(205), 'A', 'w'), dot(on(335), 'B', 'e'), dot(on(75), 'C', 'ne')]),
};
