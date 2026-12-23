import { type P } from '@/features/visual/geo';
import { dot, fig, grid, out, polar, seg, text, type Figures, type Tone } from './draw';

/** Grafo: puntos, aristas por índice y (opcional) aristas resaltadas y color de cada punto. */
const graph = (p: P[], edges: number[][], hot: number[][] = [], tones: Tone[] = [], names = '') => {
  const has = ([i, j]: number[]) => hot.some(([a, b]) => (a === i && b === j) || (a === j && b === i));
  const c = p.reduce<P>((s, q) => [s[0] + q[0] / p.length, s[1] + q[1] / p.length], [0, 0]);
  return edges.map((e) => seg(p[e[0]], p[e[1]], has(e) ? 'amber' : hot.length ? 'muted' : 'base')).join('')
    + p.map((q, i) => (names ? out(q, names[i], c, tones[i]) : dot(q, '', 'n', tones[i]))).join('');
};
const five: P[] = [[16, 40], [38, 12], [40, 48], [64, 26], [86, 44]];
const fiveE = [[0, 1], [0, 2], [1, 2], [1, 3], [2, 3], [3, 4]];
const two = (l: number, r: number, x = 24, y = 78, h = 14, top = 12): P[] => [...Array.from({ length: l }, (_, i): P => [x, top + h * i]), ...Array.from({ length: r }, (_, i): P => [y, top + h * i])];
const cube: P[] = [[24, 20], [58, 20], [58, 54], [24, 54], [42, 8], [76, 8], [76, 42], [42, 42]];

/** M10: grafos y emparejamientos. */
export const m10: Figures = {
  'M10-grafo': fig('Un grafo: 5 vértices (puntos) y 6 aristas (líneas).', [graph(five, fiveE)], 58),
  'M10-camino': fig('Un camino de longitud 3 (amarillo).', [graph(five, fiveE, [[0, 2], [2, 3], [3, 4]])], 58),
  'M10-ciclo': fig('Un ciclo de 3 aristas: es impar.', [graph(five, fiveE, [[0, 1], [1, 2], [2, 0]])], 58),
  'M10-no-conexo': fig('No conexo: del pedazo de la izquierda no se llega al de la derecha.', [graph([[16, 14], [14, 44], [40, 32], [64, 14], [86, 40]], [[0, 1], [1, 2], [0, 2], [3, 4]])], 56),
  'M10-arbol': fig('Árbol: conexo y sin ciclos. Las hojas van en verde.', [graph([[50, 8], [30, 26], [70, 26], [18, 48], [42, 48], [70, 48]], [[0, 1], [0, 2], [1, 3], [1, 4], [2, 5]], [], ['base', 'base', 'base', 'green', 'green', 'green'])], 56),
  'M10-bipartito': fig('Bipartito: dos colores, y cada arista une uno rojo con uno verde.', [graph([[26, 12], [74, 12], [74, 48], [26, 48], [50, 30]], [[0, 1], [1, 2], [2, 3], [3, 0], [1, 4], [4, 3]], [], ['red', 'green', 'red', 'green', 'red'])], 58),
  'M10-ejemplo': fig('Ana, Beto, Caro y Dani.', [graph([[22, 12], [22, 48], [54, 30], [84, 30]], [[0, 1], [0, 2], [1, 2], [2, 3]]), text([14, 12], 'A'), text([14, 48], 'B'), text([55, 22], 'C'), text([85, 22], 'D')], 58),
  'M10-ej-hoja': fig('El camino más largo (amarillo) termina en una hoja v.', [graph([[12, 40], [30, 22], [50, 36], [70, 20], [90, 34], [30, 48], [70, 48]], [[0, 1], [1, 2], [2, 3], [3, 4], [1, 5], [2, 6]], [[0, 1], [1, 2], [2, 3], [3, 4]]), text([92, 26], 'v', 'amber')], 56),
  'M10-ej-cubo': fig('De cada esquina del cubo salen 3 aristas (en amarillo, las de una).', [graph(cube, [[0, 1], [1, 2], [2, 3], [3, 0], [4, 5], [5, 6], [6, 7], [7, 4], [0, 4], [1, 5], [2, 6], [3, 7]], [[1, 0], [1, 2], [1, 5]])], 60),
  'M10-ej-impar': fig('Si x e y son del mismo color y vecinos, se cierra un ciclo impar. Los números son la distancia a v.', [graph([[14, 30], [44, 12], [44, 48], [76, 12], [76, 48]], [[0, 1], [0, 2], [1, 3], [2, 4], [3, 4]], [[3, 4]], ['red', 'green', 'green', 'red', 'red']), text([7, 30], 'v'), text([84, 12], 'x'), text([84, 48], 'y'), text([44, 5], '1', 'green'), text([44, 55], '1', 'green'), text([72, 5], '2', 'red'), text([72, 55], '2', 'red')], 60),
  'M10-ej-vecino': fig('Aunque x e y no sean vecinos, comparten un vecino z.', [graph([[14, 30], [50, 12], [50, 30], [50, 48], [86, 30]], [[0, 1], [0, 2], [4, 2], [4, 3]], [[0, 2], [2, 4]]), text([7, 30], 'x'), text([93, 30], 'y'), text([50, 23], 'z', 'amber')], 58),
  'M10-lados': fig('Los estudiantes a un lado y los proyectos al otro. Las aristas siempre cruzan.', [graph(two(3, 4), [[0, 3], [0, 4], [1, 4], [1, 5], [2, 5], [2, 6]]), text([14, 26], 'A'), text([88, 33], 'B')], 62),
  'M10-emparejamiento': fig('Emparejamiento (amarillo): cada quien con un proyecto distinto.', [graph(two(3, 3), [[0, 3], [0, 4], [1, 3], [2, 4], [2, 5]], [[0, 4], [1, 3], [2, 5]]), ...['Ana', 'Beto', 'Caro'].map((s, i) => text([12, 12 + 14 * i], s)), ...['1', '2', '3'].map((s, i) => text([85, 12 + 14 * i], s))], 50),
  'M10-ej-falla': fig('Tres estudiantes (rojos) solo apuntan a dos proyectos: uno se queda sin nada.', [graph(two(5, 5, 24, 78, 11, 8), [[0, 5], [0, 6], [1, 5], [1, 6], [2, 5], [2, 6], [3, 7], [3, 8], [4, 8], [4, 9]], [], ['red', 'red', 'red', 'base', 'base', 'red', 'red']), text([85, 8], '1'), text([85, 19], '2')], 60),
  'M10-ej-torres': fig('Cada marca del tablero (fila y columna) es una arista del grafo.', (() => {
    const p = two(3, 3, 64, 90, 16, 14);
    return [grid([14, 8], 13, ['a..', '.a.', '.aa']), graph(p, [[0, 3], [1, 4], [2, 4], [2, 5]], [[0, 3], [1, 4], [2, 4], [2, 5]]), ...[0, 1, 2].map((i) => text([8, 14.5 + 13 * i], String(i + 1)) + text([20.5 + 13 * i, 52], 'abc'[i]) + text([58, 14 + 16 * i], String(i + 1)) + text([96, 14 + 16 * i], 'abc'[i]))];
  })(), 58),
  'M10-completo': fig('K₅: cinco puntos y las 10 aristas posibles.', [graph([90, 162, 234, 306, 18].map((d) => polar([50, 32], 25, d)), [0, 1, 2, 3, 4].flatMap((i) => [0, 1, 2, 3, 4].filter((j) => j > i).map((j) => [i, j])))], 60),
  'M10-ej-mitad': fig('Las aristas amarillas unen colores distintos: esas son las que contamos.', [graph([[26, 12], [74, 12], [74, 48], [26, 48]], [[0, 1], [1, 2], [2, 3], [3, 0], [0, 2]], [[1, 2], [3, 0], [0, 2]], ['red', 'red', 'green', 'green'])], 60),
};
