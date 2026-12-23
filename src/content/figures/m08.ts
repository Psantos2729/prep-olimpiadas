import { type P } from '@/features/visual/geo';
import { circle, curve, dash, disk, dot, fig, grid, line, poly, seg, text, type Figures } from './draw';

/** Camino en cuadrícula: D = derecha, A = arriba, de tamaño `s` desde `o`. */
const walk = (o: P, s: number, w: string) => [...w].reduce<P[]>((p, c) => [...p, c === 'D' ? [p[p.length - 1][0] + s, p[p.length - 1][1]] : [p[p.length - 1][0], p[p.length - 1][1] - s]], [o]);
const net = (o: P, s: number, a: number, b: number) => grid([o[0], o[1] - s * b], s, Array.from({ length: b }, () => '.'.repeat(a)));
const ROWS = [[1], [1, 1], [1, 2, 1], [1, 3, 3, 1], [1, 4, 6, 4, 1], [1, 5, 10, 10, 5, 1]];
/** Triángulo de Pascal; `hot` son los lugares amarillos (fila, lugar) y `sum` el verde. */
const pascal = (hot: number[][], sum: number[]) => ROWS.flatMap((r, i) => r.map((v, j) => {
  const has = ([a, b]: number[]) => a === i && b === j;
  return text([50 + 14 * (j - i / 2), 8 + 10 * i], String(v), has(sum) ? 'green' : hot.some(has) ? 'amber' : 'base');
})).join('');

/** M08: caminos, dominós y triángulo de Pascal. */
export const m08: Figures = {
  'M08-camino': fig('El camino DADDA va de (0, 0) a (3, 2).', [net([26, 48], 16, 3, 2), curve(walk([26, 48], 16, 'DADDA'), 'amber'), dot([26, 48], '(0, 0)', 's'), dot([74, 16], '(3, 2)', 'n')], 60),
  'M08-ej-estrellas': fig('Las barras separan las estrellas en grupos: 2, 5, 0 y 3.', [...[...'**|*****||***'].map((c, i) => (c === '*' ? disk([8 + 7 * i, 20], 2) + circle([8 + 7 * i, 20], 2, 'amber') : seg([8 + 7 * i, 12], [8 + 7 * i, 28]))), ...([[11.5, '2'], [43, '5'], [67.5, '0'], [85, '3']] as const).map(([x, s]) => text([x, 38], s))], 46),
  'M08-ej-evitar': fig('Este camino pasa por (2, 2): se parte en antes (verde) y después (amarillo).', [net([22, 62], 11, 5, 5), curve(walk([22, 62], 11, 'DAAD'), 'green'), curve(walk([44, 40], 11, 'DADDAA'), 'amber'), dot([44, 40], '', 'n', 'red'), dot([22, 62]), dot([77, 7])], 68),
  'M08-escalera': fig('Al último escalón se llega desde uno antes o desde dos antes.', [curve(walk([14, 54], 10, 'DADADADAD')), dash([49, 21], [59, 11], 'green'), dash([39, 31], [57, 9], 'amber'), text([70, 26], '1 paso', 'green'), text([28, 18], '2 pasos', 'amber')], 60),
  'M08-ej-dominos': fig('La primera columna: un dominó vertical, o dos horizontales.', [grid([4, 12], 10, ['....', '....']), poly([[5.2, 13.2], [12.8, 13.2], [12.8, 30.8], [5.2, 30.8]], 'amber'), grid([54, 12], 10, ['....', '....']), poly([[55.2, 13.2], [72.8, 13.2], [72.8, 20.8], [55.2, 20.8]], 'green'), poly([[55.2, 23.2], [72.8, 23.2], [72.8, 30.8], [55.2, 30.8]], 'green'), text([29, 39], 'queda n − 1'), text([79, 39], 'queda n − 2')], 46),
  'M08-ej-reflexion': fig('Desde donde toca la recta roja, el camino (amarillo) se refleja (verde).', (() => {
    const o: P = [26, 60], s = 11;
    return [net(o, s, 4, 5), dash(o, [70, 16]), line([26, 49], [70, 5], 'red', 4), curve(walk(o, s, 'DAA'), 'amber'), curve(walk([37, 38], s, 'DDAAD'), 'amber'), curve(walk([37, 38], s, 'AADDA'), 'green'), dot([37, 38], '', 'n', 'red'), dot(o), dot([70, 16], '', 'n', 'amber'), dot([59, 5], '', 'n', 'green')];
  })(), 66),
  'M08-pascal': fig('Triángulo de Pascal: cada número es la suma de los dos de arriba. 4 + 6 = 10.', [pascal([[4, 1], [4, 2]], [5, 2])], 64),
  'M08-hockey': fig('Palo de hockey: 1 + 3 + 6 = 10.', [pascal([[2, 2], [3, 2], [4, 2]], [5, 3])], 64),
};
