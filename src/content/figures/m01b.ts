import { type P } from '@/features/visual/geo';
import { arc, arrow, circle, disk, dot, fig, grid, poly, row, seg, text, type Figures, type Tone } from './draw';

const cells = (n: number, f: (i: number, j: number) => string) => Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_, j) => f(i, j)).join(''));
const coin = (p: P, tone: Tone) => disk(p, 2.4, tone) + circle(p, 2.4, tone);
/** Dos cámaras con v y sus tres enemigos. */
const chamber = (x: number, v: P) => {
  const e: P[] = [[x + 9, 14], [x + 9, 42], [x + 33, 28]];
  return [6, 24].map((d) => poly([[x + d - 5, 6], [x + d + 11, 6], [x + d + 11, 50], [x + d - 5, 50]], 'muted')).join('')
    + e.map((p) => seg(v, p, (p[0] < x + 20) === (v[0] < x + 20) ? 'red' : 'muted') + dot(p)).join('') + dot(v, 'v', v[0] < x + 20 ? 'w' : 'n', 'amber');
};

/** M00 y M01: ejemplos resueltos. */
export const m01b: Figures = {
  'M00-ej-impares': fig('1 + 3 + 5 + 7 = 16: cada impar es una L que agranda el cuadrado.', [grid([24, 4], 13, cells(4, (i, j) => 'agmr'[Math.max(i, j)])), ...[1, 3, 5, 7].map((n, i) => text([30.5 + 13 * i, 10.5 + 13 * i], String(n)))], 60),
  'M00-ej-estampillas': fig('Cada flecha suma una estampilla de 4. Las cuatro bases (amarillas) alcanzan para todas las filas.', [12, 13, 14, 15].flatMap((n, i) => [0, 1, 2].map((k) => row([14 + 26 * k, 4 + 14 * i], 10, [String(n + 4 * k)], k ? '.' : 'a') + arrow([25 + 26 * k, 9 + 14 * i], [39 + 26 * k, 9 + 14 * i], 'green'))), 60),
  'M00-ej-saludos': fig('Cada línea es un saludo y cada número, los saludos de esa persona. Los impares (amarillos) son 2: una cantidad par.', (() => {
    const p: P[] = [[20, 14], [20, 48], [50, 30], [80, 14], [80, 48]], e = [[0, 1], [0, 2], [1, 2], [2, 3], [0, 3], [2, 4]], g = p.map((_, i) => e.filter((x) => x.includes(i)).length);
    const at: P[] = [[13, 11], [13, 51], [50, 38], [87, 11], [87, 51]];
    return [...e.map(([i, j]) => seg(p[i], p[j], 'muted')), ...p.map((q, i) => dot(q, '', 'n', g[i] % 2 ? 'amber' : 'base') + text(at[i], String(g[i]), g[i] % 2 ? 'amber' : 'base'))];
  })(), 58),
  'M01-ej-bloque': fig('Con n = 5: abajo, el residuo de cada suma parcial. Se repite el 3, y el bloque entre esos dos (1 + 4) suma 5.', [row([15, 12], 14, ['3', '1', '4', '1', '5'], '.aa..'), ...[0, 3, 4, 3, 4, 4].map((r, i) => seg([15 + 14 * i, 27], [15 + 14 * i, 33], 'muted') + text([15 + 14 * i, 38], String(r), i === 1 || i === 3 ? 'green' : 'base'))], 44),
  'M01-ej-monedas': fig('Una movida: se voltean 4 y las 15 caras (amarillas) pasan a 11. El número de caras siempre cambia en un par.', [...Array.from({ length: 15 }, (_, i) => coin([8 + 6 * i, 12], 'amber') + coin([8 + 6 * i, 36], i < 4 ? 'red' : 'amber')), arrow([50, 18], [50, 30], 'muted')], 44),
  'M01-ej-camaras': fig('v tiene dos enemigos en su cámara (rojo). Al cambiarlo de cámara, solo le queda uno.', [chamber(4, [13, 28]), arrow([45, 28], [55, 28], 'green'), chamber(58, [82, 28])], 54),
  'M01-ej-rey': fig('La flecha dice quién ganó. Si X le ganó a R y a todos los que R venció, X tiene más victorias que R.', (() => {
    const r: P = [22, 14], x: P = [78, 14], q: P[] = [[30, 50], [50, 50], [70, 50]];
    return [...q.map((p) => arrow(r, p, 'muted')), ...q.map((p) => arrow(x, p, 'amber')), arrow(x, r, 'amber'), ...q.map((p) => dot(p)), dot(r, 'R', 'w'), dot(x, 'X', 'e', 'amber')];
  })(), 56),
  'M01-ej-cien': fig('Los totales que quieres dejar. Entre uno y otro, el rival suma k y tú 11 − k.', [row([4, 22], 13, ['1', '12', '23', '…', '78', '89', '100'], 'ggg.gga'), ...[0, 1, 4, 5].map((i) => arc([17 + 13 * i, 22], 6, 20, 160, 'muted') + text([17 + 13 * i, 11], '+11', 'amber'))], 40),
  'M18-ej-fichas': fig('Rojo: quien juega ahí pierde. Desde cualquier otra posición le puedes dejar un rojo al rival.', [row([5, 24], 10, ['0', '1', '2', '3', '4', '5', '6', '7', '8'], 'rgggrgggr'), ...[1, 2, 3].map((k) => arc([50 + 5 * k, 24], 5 * k, 0, 180, 'muted')), text([46, 40], 'quitas 1, 2 o 3 y dejas 4', 'muted')], 46),
};
