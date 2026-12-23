import { lineCut, type P } from '@/features/visual/geo';
import { circle, dash, dot, fig, grid, out, poly, polar, seg, type Figures } from './draw';

const five: P[] = [[50, 12], [22, 52], [40, 56], [60, 56], [78, 52]];

/** M00 y M01: tableros, palomar y principio extremal. */
export const m01: Figures = {
  'M00-ej-ele': fig('La L del centro (amarilla) tapa una casilla de cada cuadrante que no tiene el hueco (rojo).', [grid([22, 4], 7, Array.from({ length: 8 }, (_, i) => Array.from({ length: 8 }, (_, j) => (i === 1 && j === 2 ? 'r' : (i === 3 && j === 4) || (i === 4 && (j === 3 || j === 4)) ? 'a' : '.')).join(''))), seg([50, 4], [50, 60]), seg([22, 32], [78, 32])], 64),
  'M00-ej-cuatro': fig('Cuatro colores en diagonal: la pieza de 1 × 4 tapa uno de cada uno.', [grid([20, 4], 6, Array.from({ length: 10 }, (_, i) => Array.from({ length: 10 }, (_, j) => 'ragm'[(i + j) % 4]).join(''))), poly([[27, 23], [49, 23], [49, 27], [27, 27]]), poly([[63, 35], [67, 35], [67, 57], [63, 57]])], 68),
  'M01-palomar': fig('5 palomas en 4 casillas: alguna casilla tiene dos.', [grid([10, 14], 20, ['.a..']), ...[[20, 24], [35, 24], [45, 24], [60, 24], [80, 24]].map(([x, y]) => dot([x, y]))], 46),
  'M01-ej-cinco': fig('Cuatro cuadraditos y cinco puntos: dos caen juntos (amarillo).', [grid([22, 6], 28, ['..', 'a.']), ...([[31, 14], [64, 24], [28, 42], [43, 55], [70, 50]] as P[]).map((p, i) => dot(p, '', 'n', i === 2 || i === 3 ? 'amber' : 'base')), dash([28, 42], [43, 55], 'amber')], 68),
  'M01-ej-circulo': fig('El círculo del centro de un cuadradito lo tapa entero.', [grid([24, 6], 11, ['.....', '.....', '..a..', '.....', '.....']), circle([51.5, 33.5], 7.9, 'amber')], 66),
  'M01-ej-seis': fig('A conoce a B, C y D (amarillo). Si dos de ellos se conocen, ya hay trío.', [...five.slice(1).map((p, i) => (i < 3 ? seg(five[0], p, 'amber') : '')), dash(five[1], five[2], 'green'), dot(five[0], 'A', 'n'), dot(five[1], 'B', 's'), dot(five[2], 'C', 's'), dot(five[3], 'D', 's'), dot([84, 30]), dot([16, 24])], 66),
  'M01-ej-vecinos': fig('El número de P es el promedio de sus cuatro vecinos.', [grid([26, 6], 16, ['...', '...', '...'].map(() => '...')), dot([42, 22], 'a', 'ne', 'green'), dot([42, 54], 'c', 'ne', 'green'), dot([26, 38], 'd', 'nw', 'green'), dot([58, 38], 'b', 'ne', 'green'), dot([42, 38], 'P', 'ne', 'amber')], 60),
  'M01-ej-ronda': fig('P₁ tiene un amigo lejos en la cadena, Pⱼ: la línea verde cierra la ronda.', (() => {
    const p: P[] = [[10, 40], [26, 40], [42, 40], [58, 40], [74, 40], [90, 40]];
    return [seg(p[0], p[5], 'muted'), `<path class="fg-green" d="M10 40Q42 2 74 40"/>`, seg(p[0], p[4], 'amber'), ...p.map((x, i) => dot(x, i === 0 ? 'P₁' : i === 1 ? 'P₂' : i === 4 ? 'Pⱼ' : i === 5 ? 'Pₖ' : '', 's'))];
  })(), 54),
  'M01-ej-cruce': fig('Si dos segmentos se cruzan en O, cambiar a los punteados acorta la suma.', (() => {
    const r: P = [18, 14], s: P = [22, 50], a: P = [82, 46], b: P = [76, 10], o = lineCut(r, a, s, b);
    return [seg(r, a), seg(s, b), dash(r, b, 'amber'), dash(s, a, 'amber'), dot(r, 'R₁', 'w', 'red'), dot(s, 'R₂', 'w', 'red'), dot(a, 'A₁', 'e', 'green'), dot(b, 'A₂', 'e', 'green'), dot(o, 'O', 'n')];
  })(), 60),
  'M01-ej-chocolate': fig('Si eliges la pieza amarilla, te comes también las verdes. La roja es la envenenada.', [grid([20, 6], 12, ['..ggg', '..ggg', '..agg', 'r....'])], 60),
  'M01-ej-josefo': fig('Ronda de 8: en la primera vuelta salen los pares (rojos).', (() => {
    const o: P = [50, 34];
    return [circle(o, 22, 'muted'), ...Array.from({ length: 8 }, (_, i) => out(polar(o, 22, 90 - 45 * i), String(i + 1), o, i % 2 ? 'red' : 'base', 6))];
  })(), 68),
};
