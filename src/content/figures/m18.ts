import { add, type P } from '@/features/visual/geo';
import { arc, arrow, circle, curve, dash, disk, dot, fig, fill, grid, line, poly, polar, seg, text, type Figures, type Tone } from './draw';

/** Cubo de n × n × n visto de esquina; `tone(i, j)` pinta cada cuadrito de una cara. */
const cube = (o: P, n: number, s: number, tone: (i: number, j: number) => Tone | '') => {
  const x: P = [0.87 * s, 0.5 * s], y: P = [-0.87 * s, 0.5 * s], z: P = [0, s];
  const at = (u: P, v: P, from: P) => (i: number, j: number): P => [from[0] + u[0] * i + v[0] * j, from[1] + u[1] * i + v[1] * j];
  const left = add(o, [y[0] * n, y[1] * n]), front = add(left, [x[0] * n, x[1] * n]);
  return [at(x, y, o), at(x, z, left), at([-y[0], -y[1]], z, front)].flatMap((p) => Array.from({ length: n * n }, (_, k) => {
    const i = k % n, j = (k - i) / n, q = [p(i, j), p(i + 1, j), p(i + 1, j + 1), p(i, j + 1)], t = tone(i, j);
    return (t ? fill(q, t) : '') + poly(q);
  })).join('');
};
const painted = (n: number) => (i: number, j: number): Tone => {
  const edge = +(i % (n - 1) === 0) + +(j % (n - 1) === 0);
  return (['green', 'amber', 'red'] as const)[edge];
};
/** Una varilla de Hanoi con discos (medio ancho, de abajo hacia arriba); el grande va en ámbar. */
const rod = (x: number, discs: number[]) => seg([x, 14], [x, 40], 'muted') + seg([x - 14, 40], [x + 14, 40], 'muted')
  + discs.map((r, i) => poly([[x - r, 40 - 5 * i], [x + r, 40 - 5 * i], [x + r, 35.5 - 5 * i], [x - r, 35.5 - 5 * i]], r === 12 ? 'amber' : 'base')).join('');
const sq: P[] = [[34, 60], [66, 60], [66, 28], [34, 28]];

/** M18: contar figuras, tableros, cubos, recorridos y juegos. */
export const m18: Figures = {
  'M18-tira': fig('En la tira caben 3 rectángulos de largo 2. Aquí van uno por uno.', [0, 1, 2].map((i) => grid([18, 6 + 20 * i], 16, [[...'....'].map((c, j) => (j === i || j === i + 1 ? 'a' : c)).join('')])), 66),
  'M18-ej-cuadrados': fig('Un cuadrado de lado 2 se decide por su esquina de arriba a la izquierda (roja). Hay 9 lugares para ella.', [grid([22, 4], 14, ['ra..', 'aa..', '....', '....']), ...[0, 1, 2].flatMap((i) => [0, 1, 2].map((j) => dot([29 + 14 * j, 11 + 14 * i], '', 'n', 'red')))], 64),
  'M18-ej-rectangulos': fig('Dos líneas verticales y dos horizontales (verdes) encierran un rectángulo.', [grid([26, 8], 16, ['...', 'aa.', 'aa.']), ...[26, 58].map((x) => line([x, 8], [x, 56], 'green', 4)), ...[24, 56].map((y) => line([26, y], [74, y], 'green', 4))], 64),
  'M18-ej-abanico': fig('Dos puntos de la base y el vértice A hacen un triángulo.', (() => {
    const a: P = [46, 10], q = [12, 30, 50, 70, 88].map((x): P => [x, 54]);
    return [fill([a, q[1], q[3]]), poly([a, q[0], q[4]]), ...q.slice(1, 4).map((p) => seg(a, p)), dot(a, 'A', 'n'), ...q.map((p, i) => dot(p, i === 0 ? 'B' : i === 4 ? 'C' : '', 's', i === 1 || i === 3 ? 'amber' : 'base'))];
  })(), 64),
  'M18-poliminos': fig('Dominó, triminós y tetraminós.', [grid([4, 6], 7, ['aa']), grid([26, 6], 7, ['ggg']), grid([26, 17], 7, ['g', 'gg']), ...([[56, 6, ['rrrr']], [56, 17, ['rr', 'rr']], [75, 17, ['rrr', ' r']], [56, 36, [' rr', 'rr']], [81, 36, ['r', 'r', 'rr']]] as const).map(([x, y, c]) => grid([x, y], 7, [...c]))], 62),
  'M18-coloreo': fig('Coloreo de ajedrez: un dominó, donde sea, tapa una casilla de cada color.', [grid([26, 6], 12, ['m.m.', '.m.m', 'm.m.', '.m.m']), poly([[27, 19], [49, 19], [49, 29], [27, 29]], 'amber'), poly([[63, 31], [73, 31], [73, 53], [63, 53]], 'amber')], 60),
  'M18-dado': fig('Las caras opuestas suman 7: arriba hay 5, así que abajo hay 2.', (() => {
    const o: P = [50, 12], s = 20;
    return [cube(o, 1, s, () => ''), text([50, 22], '5', 'amber'), text([41, 37], '1'), text([59, 37], '3'), arrow([50, 64], [50, 54], 'green'), text([57, 62], '2', 'green')];
  })(), 68),
  'M18-ej-esquinas': fig('Las dos esquinas quitadas son del mismo color.', [grid([22, 4], 7, Array.from({ length: 8 }, (_, i) => Array.from({ length: 8 }, (_, j) => (i + j === 0 || i + j === 14 ? 'r' : (i + j) % 2 ? 'm' : '.')).join(''))), poly([[44, 26], [56, 26], [56, 31], [44, 31]], 'amber')], 64),
  'M18-ej-cubo': fig('Rojo: 3 caras pintadas (esquinas). Amarillo: 2 (aristas). Verde: 1 (centros).', [cube([50, 6], 4, 8, painted(4))], 74),
  'M18-try-cubo': fig('El cubo de 3 × 3 × 3 ya cortado.', [cube([50, 8], 3, 9, () => '')], 66),
  'M18-ej-torre': fig('Los números rojos son las caras escondidas de cada dado.', [...[0, 1, 2].map((i) => poly([[36, 12 + 18 * i], [56, 12 + 18 * i], [56, 28 + 18 * i], [36, 28 + 18 * i]])), seg([22, 65], [70, 65], 'muted'), text([46, 7], '5', 'green'), text([64, 26], '2', 'red'), text([80, 38], 'suman 7', 'red'), text([80, 56], 'suman 7', 'red')], 70),
  'M18-ej-diagonal': fig('Cada triminó recto tapa un 0, un 1 y un 2. Rojo: la casilla quitada.', [grid([24, 4], 13, ['.r..', '....', '....', '....']), ...[0, 1, 2, 3].flatMap((i) => [0, 1, 2, 3].map((j) => text([30.5 + 13 * j, 10.5 + 13 * i], String((i + j + 2) % 3), 'base'))), poly([[25.5, 31.5], [61.5, 31.5], [61.5, 41.5], [25.5, 41.5]], 'amber')], 60),
  'M18-ej-eles': fig('Las dos formas de llenar un bloque de 2 × 3 con dos L.', [grid([10, 16], 12, ['aag', 'agg']), grid([54, 16], 12, ['agg', 'aag'])], 52),
  'M18-red': fig('Una red: 4 vértices y 6 aristas. De cada esquina salen 3, así que su grado es 3.', [poly(sq), seg(sq[0], sq[2]), seg(sq[1], sq[3]), ...[sq[1], sq[2], sq[0]].map((p) => seg(sq[3], p, 'amber')), ...sq.map((p) => dot(p)), text([28, 24], '3', 'amber')], 68),
  'M18-euler': fig('Euler: pasa una vez por cada línea. Sigue los números.', (() => {
    const a: P = [18, 48], b: P = [50, 48], c: P = [34, 14], d: P = [66, 14], e: P = [82, 48];
    return [...[[a, c], [c, d], [d, e], [e, b], [b, a], [c, b], [b, d]].map(([p, q]) => seg(p, q)), ...[a, b, c, d, e].map((p) => dot(p)), ...([[21, 29], [34, 54], [38, 34], [50, 9], [62, 34], [66, 54], [79, 29]] as P[]).map((p, i) => text(p, String(i + 1), 'amber'))];
  })(), 60),
  'M18-hamilton': fig('Hamilton: pasa una vez por cada punto, aunque sobren líneas.', (() => {
    const p: P[] = [[18, 48], [50, 48], [34, 14], [66, 14], [82, 48]];
    return [...[[0, 2], [2, 3], [3, 4], [4, 1], [1, 0], [2, 1], [1, 3]].map(([i, j]) => seg(p[i], p[j], 'muted')), curve([p[0], p[1], p[2], p[3], p[4]], 'amber'), ...p.map((x) => dot(x))];
  })(), 58),
  'M18-hanoi': fig('Torre de Hanoi con 3 discos: hay que pasarla a otra varilla.', [rod(18, [12, 9, 6]), rod(50, []), rod(82, [])], 46),
  'M18-ej-hanoi': fig('El grande (amarillo) solo se puede mover cuando los demás están en la otra varilla.', [rod(18, [12]), rod(50, [9, 6]), rod(82, []), arc([50, 40], 34, 40, 140, 'green')], 46),
  'M18-ej-casita': fig('Los números son los grados. Se empieza en una esquina de abajo y se termina en la otra.', (() => {
    const t: P = [50, 10];
    return [poly(sq), seg(sq[0], sq[2]), seg(sq[1], sq[3]), seg(sq[3], t), seg(t, sq[2]), ...[...sq, t, [50, 44] as P].map((p) => dot(p)), text([28, 62], '3', 'red'), text([72, 62], '3', 'red'), text([72, 26], '4'), text([28, 26], '4'), text([50, 4], '2'), text([56, 44], '4')];
  })(), 68),
  'M18-ej-mesa': fig('Mismo color: la moneda del rival y su copia, al otro lado del centro.', (() => {
    const o: P = [50, 34], m = (d: number, r: number, t: Tone) => [d, d + 180].map((x) => disk(polar(o, r, x), 5, t) + circle(polar(o, r, x), 5, t)).join('') + dash(polar(o, r, d), polar(o, r, d + 180));
    return [circle(o, 30), m(25, 21, 'green'), m(110, 16, 'red'), disk(o, 5), circle(o, 5, 'amber')];
  })(), 68),
};
