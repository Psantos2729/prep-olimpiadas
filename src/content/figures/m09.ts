import { type P } from '@/features/visual/geo';
import { arrow, circle, disk, dot, fig, grid, line, poly, polar, seg, text, type Figures } from './draw';

const board = (n: number, f: (i: number, j: number) => string) => Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_, j) => f(i, j)).join(''));
const chess = (n: number) => board(n, (i, j) => ((i + j) % 2 ? 'm' : '.'));
/** Fichas sobre un tablero: centros de las casillas (fila, columna). */
const chips = (o: P, s: number, at: number[][]) => at.map(([i, j]) => disk([o[0] + s * (j + 0.5), o[1] + s * (i + 0.5)], s * 0.32) + circle([o[0] + s * (j + 0.5), o[1] + s * (i + 0.5)], s * 0.32, 'amber')).join('');
const range = (n: number) => Array.from({ length: n }, (_, i) => i);
const O: P = [22, 4];
const heap = (x: number, n: number) => range(n).map((i) => disk([x, 46 - 7 * i], 3) + circle([x, 46 - 7 * i], 3, 'amber')).join('') + text([x, 54], String(n));

/** M09: coloraciones, cotas y juegos. */
export const m09: Figures = {
  'M09-tetrominos': fig('Los cinco tetrominós, con sus letras.', ([[4, 14, ['aaaa'], 'I'], [40, 8, ['aa', 'aa'], 'O'], [66, 8, ['aaa', ' a'], 'T'], [18, 38, [' aa', 'aa'], 'S'], [58, 32, ['a', 'a', 'aa'], 'L']] as [number, number, string[], string][]).map(([x, y, c, s]) => grid([x, y], 7, c) + text([x + 3.5 * Math.max(...c.map((r) => r.length)), y + 7 * c.length + 4.5], s)), 62),
  'M09-diagonal': fig('Diagonal módulo 3: la pieza recta de 3 siempre tapa los tres colores.', [grid([20, 4], 10, board(6, (i, j) => 'agm'[(i + j) % 3])), poly([[31.5, 25.5], [58.5, 25.5], [58.5, 32.5], [31.5, 32.5]])], 68),
  'M09-ej-bloques': fig('Bloques de 2 × 2 como ajedrez. Cada ficha de 1 × 4 tapa 2 y 2.', [grid([20, 4], 6, board(10, (i, j) => ((Math.floor(i / 2) + Math.floor(j / 2)) % 2 ? '.' : 'm'))), poly([[21, 11], [43, 11], [43, 15], [21, 15]], 'amber'), poly([[45, 41], [67, 41], [67, 45], [45, 45]], 'amber')], 68),
  'M09-ej-rectas': fig('Esta recta corta a dos dominós. Siempre corta a un número par.', [grid(O, 9.5, board(6, () => '.')), line([50.5, 4], [50.5, 61], 'red', 2), ...[[1, 2], [4, 2]].map(([i, j]) => poly([[23.5 + 9.5 * j, 5.5 + 9.5 * i], [39.5 + 9.5 * j, 5.5 + 9.5 * i], [39.5 + 9.5 * j, 12 + 9.5 * i], [23.5 + 9.5 * j, 12 + 9.5 * i]], 'amber'))], 66),
  'M09-ej-triangulo': fig('Tres puntos a distancia 1 y solo dos colores: dos se repiten.', (() => {
    const p: P[] = [90, 210, 330].map((d) => polar([50, 34], 24, d));
    return [poly(p), dot(p[0], '', 'n', 'red'), dot(p[1], '', 'n', 'red'), dot(p[2], '', 'n', 'green'), text([32, 26], '1'), text([68, 26], '1'), text([50, 52], '1')];
  })(), 58),
  'M09-ej-caballo': fig('Todos los saltos del caballo caen en el otro color.', [grid([20, 4], 12, chess(5)), ...[[0, 1], [0, 3], [1, 0], [1, 4], [3, 0], [3, 4], [4, 1], [4, 3]].map(([i, j]) => arrow([50, 34], [26 + 12 * j, 10 + 12 * i])), dot([50, 34])], 68),
  'M09-ej-te': fig('La T tapa 3 de un color y 1 del otro. La O tapa 2 y 2.', [grid([12, 12], 11, ['m.m', ' m ']), grid([62, 12], 11, ['m.', '.m']), text([28.5, 42], 'T'), text([73, 42], 'O')], 50),
  'M09-try-esquinas': fig('Un rectángulo con sus cuatro esquinas del mismo color.', [grid([15, 14], 10, ['.a.m.a.', 'm..mm..', '.a.m.a.']), poly([[30, 19], [70, 19], [70, 39], [30, 39]], 'green')], 52),
  'M09-torres': fig('Una torre ataca su fila y su columna. En la diagonal ninguna se ataca.', [grid(O, 7, chess(8)), chips(O, 7, range(8).map((i) => [i, i]))], 64),
  'M09-grafo': fig('A tiene grado 3. A, B y C forman un triángulo.', (() => {
    const p: P[] = [[28, 30], [56, 12], [56, 48], [84, 30]];
    return [seg(p[0], p[1], 'amber'), seg(p[1], p[2], 'amber'), seg(p[2], p[0], 'amber'), seg(p[0], [10, 48]), seg(p[1], p[3]), dot([10, 48]), dot(p[0], 'A', 'n'), dot(p[1], 'B', 'n'), dot(p[2], 'C', 's'), dot(p[3])];
  })(), 60),
  'M09-ej-reyes': fig('Un rey por bloque de 2 × 2: caben 16.', [grid(O, 7, board(8, () => '.')), ...range(5).flatMap((i) => [seg([22 + 14 * i, 4], [22 + 14 * i, 60]), seg([22, 4 + 14 * i], [78, 4 + 14 * i])]), chips(O, 7, range(16).map((k) => [2 * (k % 4), 2 * Math.floor(k / 4)]))], 64),
  'M09-ej-marcas': fig('Marcadas: las casillas grises. Todo dominó tapa una.', [grid(O, 7, chess(8)), poly([[37, 12], [49, 12], [49, 17], [37, 17]], 'amber'), poly([[58, 33], [63, 33], [63, 45], [58, 45]], 'amber')], 64),
  'M09-ej-mantel': fig('Dos grupos; cada quien conoce a todos los del otro grupo. No hay triángulos.', (() => {
    const l = range(3).map((i): P => [26, 12 + 18 * i]), r = range(3).map((i): P => [74, 12 + 18 * i]);
    return [...l.flatMap((a) => r.map((b) => seg(a, b, 'muted'))), ...l.map((p) => dot(p, '', 'n', 'red')), ...r.map((p) => dot(p, '', 'n', 'green'))];
  })(), 60),
  'M09-ej-alfiles': fig('8 alfiles arriba y 6 abajo: 14.', [grid(O, 7, chess(8)), chips(O, 7, [...range(8).map((j) => [0, j]), ...range(6).map((j) => [7, j + 1])])], 64),
  'M09-try-cuatro': fig('Las casillas donde i + j es múltiplo de 4: toda ficha de 1 × 4 tapa una.', [grid(O, 7, board(8, (i, j) => ((i + j + 2) % 4 ? '.' : 'a'))), poly([[37, 26], [63, 26], [63, 31], [37, 31]])], 64),
  'M09-nim': fig('Nim con montones de 3, 4 y 5. En tu turno quitas de un solo montón.', [heap(28, 3), heap(50, 4), heap(72, 5)], 60),
  'M09-ej-fila': fig('Las tres fichas en su fila. Mover a la izquierda es quitar de un montón.', [grid([2, 18], 8, ['............']), chips([2, 18], 8, [[0, 2], [0, 6], [0, 11]]), ...[3, 7, 12].map((k) => text([8 * k - 2, 32], String(k))), arrow([92, 13], [38, 13], 'green')], 40),
};
