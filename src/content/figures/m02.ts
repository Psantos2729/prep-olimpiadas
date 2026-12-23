import { type P } from '@/features/visual/geo';
import { arc, arrow, circle, curve, dash, disk, dot, fig, grid, line, right, seg, text, type Figures } from './draw';

/** Gráfica de `f` entre `a` y `b`, con el origen en `o` y `k` unidades de dibujo por cada 1 (x, y). */
const plot = (o: P, k: P) => {
  const at = (x: number, y: number): P => [o[0] + k[0] * x, o[1] - k[1] * y];
  return { at, of: (f: (x: number) => number, a: number, b: number) => Array.from({ length: 33 }, (_, i) => a + ((b - a) * i) / 32).map((x) => at(x, f(x))) };
};
const axes = (o: P, x0: number, x1: number, y0: number, y1: number) => arrow([x0, o[1]], [x1, o[1]], 'muted') + arrow([o[0], y0], [o[0], y1], 'muted');
/** Parábola en U con el vértice a `y` del eje horizontal. */
const cup = (x: number, dy: number) => seg([x - 14, 34], [x + 14, 34], 'muted') + curve(Array.from({ length: 25 }, (_, i): P => [x - 11 + (22 * i) / 24, 34 + dy - 26 * (((i - 12) / 12) ** 2)]), 'amber')
  + (dy < 0 ? '' : [...new Set([-1, 1].map((s) => x + s * 11 * Math.sqrt(dy / 26)))].map((q) => dot([q, 34], '', 'n', 'green')).join(''));

const sq = plot([20, 62], [18, 6]), root = plot([14, 52], [16, 20]), bell = plot([16, 56], [26, 40]), near = plot([26, 58], [7, 7]);

/** M02, M03, M05, M07 y M16: gráficas y dibujos de álgebra. */
export const m02: Figures = {
  'M02-am-gm': fig('Con 4 y 9: el radio es la media aritmética (6,5) y la altura es la geométrica (6). La altura nunca pasa del radio.', (() => {
    const o: P = [50, 48], r = 36, u = r / 6.5, x = 50 - r + 4 * u, y = 48 - 6 * u;
    return [arc(o, r, 0, 180, 'base'), seg([14, 48], [86, 48]), seg(o, [50, 48 - r], 'green'), seg([x, 48], [x, y], 'amber'), right([86, 48], [x, 48], [x, y]), text([(14 + x) / 2, 54], '4'), text([(86 + x) / 2, 54], '9'), text([56, 30], '6,5', 'green'), text([x - 4, 34], '6', 'amber')];
  })(), 60),
  'M02-ej-cercano': fig('El punto de la recta más cercano al origen es (3, 4), a distancia 5.', (() => {
    const o = near.at(0, 0), p = near.at(3, 4);
    return [axes(o, 14, 92, 64, 6), line(near.at(-0.4, 6.55), near.at(7.6, 0.55), 'base', 2), circle(o, 35, 'muted'), seg(o, p, 'amber'), right(o, p, near.at(7, 1)), dot(p, '(3, 4)', 'ne', 'amber'), text([32, 42], '5', 'amber')];
  })(), 66),
  'M03-discriminante': fig('Δ > 0: corta el eje en dos puntos. Δ = 0: lo toca en uno. Δ < 0: no lo toca.', [cup(18, 12), cup(50, 0), cup(82, -7), text([18, 56], 'Δ &gt; 0'), text([50, 56], 'Δ = 0'), text([82, 56], 'Δ &lt; 0')], 62),
  'M03-interpolar': fig('Por dos puntos pasa una sola recta; por tres, una sola parábola (o una recta).', (() => {
    const q = plot([72, 50], [9, 9]), f = (x: number) => x * x - 0.4 * x + 0.6;
    return [line([12, 46], [36, 14], 'amber', 5), dot([15, 42]), dot([33, 18]), curve(q.of(f, -1.9, 2.3), 'amber'), ...[-1.5, 0.4, 2].map((x) => dot(q.at(x, f(x))))];
  })(), 58),
  'M05-convexa': fig('Convexa: la cuerda (verde) queda arriba de la gráfica. Aquí f(x) = x² entre 1 y 3.', [axes([20, 62], 12, 90, 66, 4), curve(sq.of((x) => x * x, 0, 3.05), 'amber'), seg(sq.at(1, 1), sq.at(3, 9), 'green'), dash(sq.at(2, 5), sq.at(2, 4)), dot(sq.at(1, 1)), dot(sq.at(3, 9)), dot(sq.at(2, 5), '5', 'nw', 'green'), dot(sq.at(2, 4), '4', 'se', 'amber')], 68),
  'M05-concava': fig('Cóncava: la cuerda queda abajo. Aquí f(x) = √x.', [axes([14, 52], 8, 92, 58, 6), curve([...root.of((x) => Math.sqrt(x), 0, 0.3), ...root.of((x) => Math.sqrt(x), 0.3, 4.4)], 'amber'), seg(root.at(0.4, Math.sqrt(0.4)), root.at(4, 2), 'green'), dot(root.at(0.4, Math.sqrt(0.4))), dot(root.at(4, 2))], 60),
  'M05-pendiente': fig('Pendiente 3: por cada paso a la derecha, la recta sube 3.', [grid([30, 6], 12, ['....', '....', '....', '....']), line([42, 54], [58, 6], 'amber', 0), dash([42, 54], [54, 54], 'green'), dash([54, 54], [54, 18], 'green'), text([48, 60], '1', 'green'), text([59, 36], '3', 'green')], 66),
  'M05-tangente': fig('La tangente toca la gráfica en el punto y lleva su misma dirección.', [axes([20, 62], 12, 90, 66, 4), curve(sq.of((x) => x * x, 0, 3.05), 'base'), line(sq.at(1.2, 0.8), sq.at(3, 8), 'amber', 3), dot(sq.at(2, 4), '', 'n', 'green'), text([53, 32], 'x₀', 'green')], 68),
  'M05-ej-tangente': fig('La gráfica nunca baja de la tangente (amarilla): se tocan en x = 1.', [axes([16, 56], 10, 94, 60, 6), curve(bell.of((x) => 1 / (1 + x * x), 0, 2.9)), seg(bell.at(0, 1), bell.at(2.15, -0.075), 'amber'), dot(bell.at(1, 0.5), '', 'n', 'green'), dash(bell.at(1, 0.5), bell.at(1, 0)), text([42, 62], '1')], 66),
  'M07-dos-cuadrados': fig('13 = 4 + 9: dos cuadrados.', [grid([20, 24], 10, ['aa', 'aa']), text([48, 34], '+'), grid([56, 14], 10, ['ggg', 'ggg', 'ggg'])], 50),
  'M16-triangulares': fig('1, 3, 6 y 10 puntos en triángulo.', [1, 2, 3, 4].map((n, k) => Array.from({ length: n }, (_, i) => Array.from({ length: i + 1 }, (_, j) => disk([[8, 24, 48, 80][k] + 7 * (j - i / 2), 34 - 6.2 * (n - 1 - i)], 2) + circle([[8, 24, 48, 80][k] + 7 * (j - i / 2), 34 - 6.2 * (n - 1 - i)], 2, 'amber')).join('')).join('') + text([[8, 24, 48, 80][k], 43], String((n * (n + 1)) / 2))), 50),
};
