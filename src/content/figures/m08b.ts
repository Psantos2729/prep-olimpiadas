import { type P } from '@/features/visual/geo';
import { arc, arrow, circle, dash, disk, dot, fig, grid, polar, poly, row, seg, text, type Figures, type Tone } from './draw';

const range = (n: number) => Array.from({ length: n }, (_, i) => i);
const chip = (p: P, tone: Tone) => disk(p, 2.4, tone) + circle(p, 2.4, tone);
/** Montón de fichas; las primeras `off` de arriba, en rojo. */
const heap = (x: number, n: number, off = 0) => range(n).map((i) => chip([x, 52 - 5.6 * i], i >= n - off ? 'red' : 'amber')).join('') + text([x, 60], String(n));
/** Pila de panqueques (medio ancho, de arriba hacia abajo); el mayor va en ámbar. */
const stack = (x: number, w: number[]) => w.map((r, i) => poly([[x - r, 14 + 7 * i], [x + r, 14 + 7 * i], [x + r, 19.5 + 7 * i], [x - r, 19.5 + 7 * i]], r === 13 ? 'amber' : 'base')).join('');
const young = (x: number, y: number, parts: number[]) => grid([x, y], 5, parts.map((k) => 'a'.repeat(k)));
const lineTo = (p: P[], e: number[][], tone: Tone = 'muted') => e.map(([i, j]) => seg(p[i], p[j], tone)).join('');

/** M08, M09, M10, M15 y M18: ejemplos resueltos. */
export const m08b: Figures = {
  'M08-ej-aplastar': fig('Al quitar los dos huecos obligatorios (rojos), {2, 5, 9} se vuelve {2, 4, 7}.', [row([5, 8], 9, range(10).map((i) => String(i + 1)), '.ar.ar..a.'), arrow([50, 20], [50, 30], 'muted'), row([14, 33], 9, range(8).map((i) => String(i + 1)), '.a.a..a.')], 46),
  'M08-ej-divisores': fig('Marca la casilla (d, k) si d divide a k. Por columnas cuentas divisores; por filas, múltiplos: 27 en total.', [grid([24, 6], 5.6, range(10).map((i) => range(10).map((j) => ((j + 1) % (i + 1) ? '.' : 'a')).join(''))), ...[1, 5, 10].map((n) => text([21.2 + 5.6 * n, 66], String(n)) + text([18, 3.2 + 5.6 * n], String(n))), text([88, 66], 'k', 'green'), text([10, 34], 'd', 'green')], 70),
  'M08-ej-comites': fig('Siete personas (puntos) y siete comités (seis segmentos y el círculo). Por cada punto pasan 3; en amarillo, los de uno.', (() => {
    const o: P = [50, 40], v = [90, 210, 330].map((d) => polar(o, 34, d)), m = [270, 30, 150].map((d) => polar(o, 17, d));
    return [poly(v), circle(o, 17), ...v.map((p, i) => seg(p, m[i], 'base')), seg(v[1], v[2], 'amber'), seg(v[0], v[1], 'amber'), seg(v[1], m[1], 'amber'), dot(o), ...m.map((p) => dot(p)), dot(v[0]), dot(v[2]), dot(v[1], '', 'n', 'amber')];
  })(), 62),
  'M08-ej-unos': fig('Si empieza con 0, el resto es libre. Si empieza con 1, sigue un 0 obligado.', [row([12, 8], 10, ['0'], 'g'), poly([[22, 8], [88, 8], [88, 18], [22, 18]], 'muted'), text([55, 13], 'válida de largo n − 1'), row([12, 28], 10, ['1', '0'], 'ar'), poly([[32, 28], [88, 28], [88, 38], [32, 38]], 'muted'), text([60, 33], 'válida de largo n − 2')], 44),
  'M08-ej-parentesis': fig('El primer paréntesis y el que lo cierra (amarillos) separan lo de adentro y lo de afuera.', [text([8, 24], '(', 'amber'), poly([[13, 17], [43, 17], [43, 31], [13, 31]], 'muted'), text([28, 24], 'i pares'), text([48, 24], ')', 'amber'), poly([[53, 17], [94, 17], [94, 31], [53, 31]], 'muted'), text([73.5, 24], 'n − 1 − i pares')], 38),
  'M08-ej-sombreros': fig('Las flechas dicen de quién es el sombrero que toma cada uno. Izquierda: 1 y k se intercambian. Derecha: k toma otro.', [arrow([14, 24], [36, 24]), arrow([36, 32], [14, 32], 'green'), dot([10, 28], '1', 's'), dot([40, 28], 'k', 's'), arrow([64, 28], [86, 28]), arrow([88, 25], [78, 9], 'green'), dot([62, 28], '1', 's'), dot([89, 28], 'k', 's'), dot([76, 7], '', 'n')], 40),
  'M08-ej-chicas-chicos': fig('Con n = 3: un comité de 3 con 1 chica (verde) y 2 chicos (amarillo).', [...range(3).map((i) => (i === 1 ? chip([30 + 20 * i, 14], 'green') : circle([30 + 20 * i, 14], 2.4, 'muted'))), ...range(3).map((i) => (i ? chip([30 + 20 * i, 36], 'amber') : circle([30, 36], 2.4, 'muted'))), text([12, 14], 'chicas'), text([12, 36], 'chicos')], 46),
  'M08-ej-particiones': fig('Particiones de 5. Arriba, con partes impares; abajo, con partes distintas: 3 y 3.', [young(6, 6, [5]), young(44, 6, [3, 1, 1]), young(78, 6, [1, 1, 1, 1, 1]), young(6, 42, [5]), young(44, 42, [4, 1]), young(76, 42, [3, 2])], 56),
  'M09-ej-ordenar': fig('En cada paso se cambian dos vecinos (amarillos) y hay una inversión menos: 2, 1, 0.', [row([32, 4], 12, ['3', '1', '2'], 'aa.'), row([32, 23], 12, ['1', '3', '2'], '.aa'), row([32, 42], 12, ['1', '2', '3'], 'ggg'), arrow([50, 16.5], [50, 22.5], 'muted'), arrow([50, 35.5], [50, 41.5], 'muted')], 58),
  'M09-ej-panqueques': fig('Volteas desde el mayor (amarillo) y queda arriba; volteas todo y queda abajo.', [stack(16, [6, 13, 9, 4]), arrow([30, 27], [36, 27], 'green'), stack(50, [13, 6, 9, 4]), arrow([64, 27], [70, 27], 'green'), stack(84, [4, 9, 6, 13])], 46),
  'M09-ej-cadenas': fig('Dos de los grupos. En cada fila, cada número divide a los que siguen: solo puedes elegir uno.', [row([6, 8], 14, ['5', '10', '20', '40', '80'], '....a'), row([6, 30], 14, ['3', '6', '12', '24', '48', '96'], '.....a')], 50),
  'M09-ej-nim': fig('La buena jugada: quitar 2 (rojas) del montón de 3. Queda 1, 4, 5.', [heap(28, 3, 2), heap(50, 4), heap(72, 5)], 65),
  'M09-ej-grundy': fig('Arriba, las fichas; abajo, su número de Grundy. El patrón se repite cada 7.', [row([6, 8], 8, range(11).map(String), 'mmmmmmm....'), row([6, 24], 8, '01012320101'.split(''), 'r.r....r.r.')], 38),
  'M09-ej-suma-juegos': fig('Quitas 3 (rojas) del montón de 5: así los tres montones quedan con número de Grundy 0.', [heap(28, 5, 3), heap(50, 7), heap(72, 9)], 65),
  'M10-ej-grados': fig('Si u es vecino de todos, no puede haber un vértice sin vecinos: le faltaría la línea roja.', (() => {
    const p: P[] = [[50, 28], [22, 12], [22, 46], [50, 52], [82, 28]];
    return [lineTo(p, [[0, 1], [0, 2], [0, 3], [1, 2]]), dash(p[0], p[4], 'red'), dot(p[0], 'u', 'n', 'amber'), ...p.slice(1, 4).map((q) => dot(q)), dot(p[4], '0', 'e', 'red')];
  })(), 60),
  'M10-ej-regular': fig('Todos con grado 2. De dos vértices (amarillos) salen 4 aristas, y cada vecino recibe a lo más 2: hay al menos 2 vecinos.', (() => {
    const p = [...range(4), ...range(4)].map((i, k): P => [k < 4 ? 26 : 74, 10 + 14 * i]), hot = [[0, 4], [0, 5], [1, 5], [1, 6]];
    return [lineTo(p, [[2, 6], [2, 7], [3, 7], [3, 4]]), lineTo(p, hot, 'amber'), ...p.map((q, i) => dot(q, '', 'n', i < 2 ? 'amber' : i > 3 && i < 7 ? 'green' : 'base'))];
  })(), 60),
  'M10-ej-cartas': fig('Versión chica: 3 montones de 4 cartas. De cada uno se elige una (amarilla) y salen los tres valores.', ['AA23', 'A223', 'A233'].map((s, i) => row([26, 6 + 16 * i], 12, [...s], ['a...', '.a..', '...a'][i])), 54),
  'M10-ej-fijos': fig('Esta permutación deja en su lugar al 2 y al 4: dos puntos fijos.', [...range(5).map((i) => text([25 + 12.5 * i, 8], String(i + 1), 'muted')), row([18.75, 14], 12.5, ['3', '2', '5', '4', '1'], '.a.a.')], 32),
  'M10-ej-caras': fig('C es cara y X es cruz. Aquí hay tres parejas de caras seguidas (arcos).', [row([5, 18], 9, [...'CCCXCXXCCX'], 'aaa.a..aa.'), ...[1, 2, 8].map((i) => arc([5 + 9 * i, 17], 4.5, 0, 180, 'green'))], 32),
  'M15-ej-areas': fig('Este rectángulo de 3 × 2 suma 1 en cada una de sus 6 casillas: aporta su área.', [grid([22, 4], 7, range(8).map((i) => range(8).map((j) => ((i === 2 || i === 3) && j > 1 && j < 5 ? 'a' : '.')).join('')))], 64),
  'M15-ej-ternas': fig('Dos ternas vecinas comparten dos números. Si suman igual, los de las puntas (rojos) son iguales.', (() => {
    const o: P = [50, 34], t = (r: number, a: number, b: number, tone: Tone) => arc(o, r, a, b, tone);
    return [circle(o, 22, 'muted'), t(16, 45, 135, 'amber'), t(28, 5, 95, 'green'), ...range(9).map((i) => dot(polar(o, 22, 130 - 40 * i), '', 'n', i === 0 || i === 3 ? 'red' : 'base'))];
  })(), 66),
  'M18-ej-extremos': fig('La A solo tiene dos lugares posibles (amarillos). Las otras cuatro llenan el resto.', [row([20, 10], 12, ['A', '', '', '', 'A'], 'a...a')], 30),
  'M18-ej-juntos': fig('Ana y Beto pegados cuentan como una sola cosa: quedan 4 para ordenar.', [row([20, 10], 12, ['', 'A', 'B', '', ''], '.aa..'), poly([[31, 9], [57, 9], [57, 23], [31, 23]], 'green')], 30),
  'M18-ej-separados': fig('Un acomodo que sirve: entre Ana y Beto hay al menos una silla.', [row([20, 10], 12, ['A', '', '', 'B', ''], 'a..a.')], 30),
};
