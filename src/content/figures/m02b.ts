import { type P } from '@/features/visual/geo';
import { arrow, circle, curve, dash, disk, dot, fig, grid, line, poly, right, row, seg, text, type Figures } from './draw';

/** Gráfica con el origen en `o` y `k` unidades de dibujo por cada 1 (x, y). */
const plot = (o: P, k: P) => {
  const at = (x: number, y: number): P => [o[0] + k[0] * x, o[1] - k[1] * y];
  return { at, of: (f: (x: number) => number, a: number, b: number) => curve(Array.from({ length: 41 }, (_, i) => a + ((b - a) * i) / 40).map((x) => at(x, f(x))), 'amber'), axes: (x0: number, x1: number, y0: number, y1: number) => arrow([x0, o[1]], [x1, o[1]], 'muted') + arrow([o[0], y0], [o[0], y1], 'muted') };
};
const a = plot([18, 58], [20, 12]), b = plot([16, 60], [12, 5]), c = plot([42, 60], [18, 7]), d = plot([16, 58], [36, 17]), e = plot([58, 26], [15, 1.5]), g = plot([16, 54], [10, 5]);
const box = (x: number, y: number, w: number, s: string, tone: 'amber' | 'base') => poly([[x, y], [x + w, y], [x + w, y - 8], [x, y - 8]], tone) + text([x + w / 2, y - 4], s, tone);

/** M02 a M07 y M16: ejemplos resueltos. */
export const m02b: Figures = {
  'M02-ej-suma-inverso': fig('La gráfica de x + 1/x nunca baja de 2, y toca el 2 en x = 1.', [a.axes(12, 96, 62, 4), dash(a.at(0, 2), a.at(3.7, 2), 'green'), a.of((x) => x + 1 / x, 0.25, 3.7), dot(a.at(1, 2), '', 'n', 'green'), dash(a.at(1, 2), a.at(1, 0)), text([38, 63], '1'), text([13, 34], '2', 'green')], 66),
  'M03-ej-minimo': fig('El punto más bajo de la parábola es (3, 4).', [b.axes(10, 94, 64, 4), b.of((x) => x * x - 6 * x + 13, 0.35, 5.65), dash(b.at(3, 4), b.at(3, 0)), dash(b.at(3, 4), b.at(0, 4)), dot(b.at(3, 4), '', 'n', 'green'), text([52, 65], '3', 'green'), text([11, 40], '4', 'green')], 68),
  'M03-ej-producto': fig('Rectángulos con x + y = 4: el de 2 × 2 tiene el área más grande.', [grid([14, 28], 11, ['mmm']), text([30.5, 44], '3 · 1 = 3'), grid([62, 17], 11, ['aa', 'aa']), text([73, 44], '2 · 2 = 4', 'amber')], 50),
  'M03-ej-tres-puntos': fig('La única parábola que pasa por los tres puntos: x² + x + 1.', [c.axes(6, 96, 64, 4), c.of((x) => x * x + x + 1, -1.8, 2.15), dot(c.at(0, 1)), text([33, 48], '(0, 1)'), dot(c.at(1, 3)), text([69, 40], '(1, 3)'), dot(c.at(2, 7)), text([87, 12], '(2, 7)')], 68),
  'M04-ej-media': fig('El valor en el punto medio es el promedio de los valores en los extremos.', [g.axes(10, 94, 58, 6), line(g.at(0.5, 1.8), g.at(7, 7), 'amber', 3), ...[1, 3.5, 6].map((x) => dash(g.at(x, 1.4 + 0.8 * x), g.at(x, 0), 'muted') + dot(g.at(x, 1.4 + 0.8 * x), '', 'n', x === 3.5 ? 'green' : 'base')), text([26, 59], 'x'), text([76, 59], 'y'), text([51, 59], 'medio', 'green')], 62),
  'M05-ej-inverso': fig('Con a, b y c en la curva 1/x, el promedio de las tres alturas (verde) queda arriba de la curva.', (() => {
    const f = (x: number) => 1 / x, p = [0.45, 0.8, 1.75].map((x) => d.at(x, f(x)));
    return [d.axes(10, 96, 62, 4), poly(p, 'muted'), d.of(f, 0.33, 2.1), ...p.map((q, i) => dot(q, 'abc'[i], 'sw')), dash(d.at(1, 1), d.at(1, (f(0.45) + f(0.8) + f(1.75)) / 3)), dot(d.at(1, 1), '', 'n', 'amber'), dot(d.at(1, (f(0.45) + f(0.8) + f(1.75)) / 3), '', 'n', 'green'), dash(d.at(1, 1), d.at(1, 0)), text([52, 63], '1')];
  })(), 66),
  'M05-ej-falla': fig('La curva x³ queda arriba de la tangente solo hasta x = −2; más a la izquierda pasa abajo.', [e.axes(10, 96, 62, 4), e.of((x) => x ** 3, -2.75, 2.35), seg(e.at(-2.9, -10.7), e.at(2.7, 6.1), 'green'), dash(e.at(-2, 0), e.at(-2, -8)), dot(e.at(1, 1), '', 'n', 'green'), dot(e.at(-2, -8), '', 'n', 'red'), text([27, 21], '−2', 'red'), text([73, 32], '1', 'green')], 64),
  'M06-ej-pesas': fig('Para medir 20: 20 + 9 + 1 = 27 + 3.', [seg([50, 14], [50, 52], 'muted'), seg([36, 52], [64, 52], 'muted'), seg([22, 14], [78, 14]), ...[22, 78].flatMap((x) => [seg([x, 14], [x - 17, 40], 'muted'), seg([x, 14], [x + 17, 40], 'muted'), seg([x - 19, 40], [x + 19, 40])]), box(7, 40, 12, '20', 'amber'), box(20, 40, 9, '9', 'base'), box(30, 40, 7, '1', 'base'), box(66, 40, 14, '27', 'base'), box(81, 40, 9, '3', 'base')], 56),
  'M07-ej-entre': fig('Con x = 4: 21 pasa del cuadrado de 4 × 4 y no alcanza a llenar el de 5 × 5.', [grid([24, 4], 11, ['mmmma', 'mmmma', 'mmmma', 'mmmma', 'a....'])], 62),
  'M07-ej-triangular': fig('36 puntos: forman un triángulo de 8 filas y también un cuadrado de 6 × 6.', [...Array.from({ length: 8 }, (_, i) => Array.from({ length: i + 1 }, (_, j) => disk([26 + 5.6 * (j - i / 2), 8 + 5.6 * i], 1.9) + circle([26 + 5.6 * (j - i / 2), 8 + 5.6 * i], 1.9, 'amber')).join('')), ...Array.from({ length: 36 }, (_, k) => [61 + 5.6 * (k % 6), 14 + 5.6 * Math.floor(k / 6)] as P).map((p) => disk(p, 1.9, 'green') + circle(p, 1.9, 'green'))], 54),
  'M07-ej-cateto': fig('Los cuatro triángulos con un cateto de 12. Los otros catetos son 5, 9, 16 y 35.', (() => {
    const t: P = [10, 8], q: P = [10, 38];
    return [...[5, 9, 16, 35].map((n) => seg(t, [10 + 2.3 * n, 38], 'amber') + text([10 + 2.3 * n, 43.5], String(n))), seg(t, q), seg(q, [90.5, 38]), right(t, q, [90, 38], 'base', 3.5), text([4.5, 23], '12')];
  })(), 49),
  'M16-ej-gauss': fig('Con 1 + 2 + 3 + 4 + 5: dos escaleras iguales llenan un rectángulo de 5 × 6. Una sola es la mitad.', [grid([20, 8], 10, ['aggggg', 'aagggg', 'aaaggg', 'aaaagg', 'aaaaag'])], 62),
  'M16-ej-dobles': fig('1 + 2 + 4 + 8 llena el cuadrado de 16 menos una casilla.', [grid([24, 4], 13, ['.arr', 'gggg', 'mmmm', 'mmmm']), text([30.5, 10.5], '?')], 60),
  'M16-ej-faros': fig('Los destellos cada 12 y cada 18 segundos vuelven a coincidir en el 36.', [seg([12, 18], [92, 18], 'muted'), seg([12, 38], [92, 38], 'muted'), ...[0, 12, 24, 36].map((t) => dot([14 + 2 * t, 18], String(t), 'n', t % 36 ? 'base' : 'amber')), ...[0, 18, 36].map((t) => dot([14 + 2 * t, 38], String(t), 's', t % 36 ? 'base' : 'amber')), dash([14, 18], [14, 38], 'amber'), dash([86, 18], [86, 38], 'amber')], 50),
  'M16-ej-criba': fig('Al terminar la criba, lo que queda sin tachar (amarillo) son los primos.', [0, 1, 2, 3, 4].map((i) => {
    const n = Array.from({ length: 10 }, (_, j) => 10 * i + j + 1);
    return row([5, 4 + 9 * i], 9, n.map(String), n.map((x) => (x > 1 && [2, 3, 5, 7].every((p) => x === p || x % p) ? 'a' : 'm')).join(''));
  }), 52),
};
