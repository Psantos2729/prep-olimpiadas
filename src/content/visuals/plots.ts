import type { PlotVisual } from '@/features/visual/types';

type F = (x: number, p: Record<string, number>) => number;
const num = (x: number) => x.toFixed(2).replace('.', ',');

/** Mínimo de izq − der en el intervalo (muestreado): si nunca baja de 0, la desigualdad se cumple ahí. */
const gap = (left: F, right: F, [a, b]: [number, number]) => (p: Record<string, number>): [string, string][] => {
  let best = Infinity, at = a;
  for (let k = 0; k <= 400; k++) {
    const x = a + ((b - a) * k) / 400, d = left(x, p) - right(x, p);
    if (Number.isFinite(d) && d < best) [best, at] = [d, x];
  }
  return [['mín. de izquierda − derecha', `${num(best)} en x = ${num(at)}`]];
};

/** Desigualdad izq ≥ der vista como dos curvas en x, con las otras variables en deslizadores. */
function ineq(note: string, x: [number, number], y: [number, number], params: PlotVisual['params'], left: [string, F], right: [string, F]): PlotVisual {
  return {
    kind: 'plot', note, x, y, params,
    fns: [{ label: left[0], f: left[1], tone: 'amber' }, { label: right[0], f: right[1], tone: 'green' }],
    measures: gap(left[1], right[1], x),
  };
}

export const plots: Record<string, PlotVisual> = {
  'M02-E07': ineq('b = 1 y c = t fijos; mueves a = x. ¿Dónde se tocan las curvas?', [0.05, 4], [1, 3], [{ name: 't', min: 0.1, max: 3, value: 1 }],
    ['a/(b+c) + b/(c+a) + c/(a+b)', (a, { t }) => a / (1 + t) + 1 / (t + a) + t / (a + 1)], ['3/2', () => 1.5]),
  'M02-E08': ineq('abc = 1: a = x, b = t y c = 1/(xt). Busca dónde se tocan.', [0.2, 3], [0, 10], [{ name: 't', min: 0.3, max: 3, value: 1 }],
    ['a² + b² + c²', (a, { t }) => a * a + t * t + 1 / (a * t) ** 2], ['a + b + c', (a, { t }) => a + t + 1 / (a * t)]),
  'M02-E11': ineq('a + b + c = 3: a = x, b = t, c = 3 − x − t.', [0, 3], [0, 4], [{ name: 't', min: 0, max: 2.9, value: 1 }],
    ['√a + √b + √c', (a, { t }) => Math.sqrt(a) + Math.sqrt(t) + Math.sqrt(3 - a - t)],
    ['ab + bc + ca', (a, { t }) => (a + t > 3 ? NaN : a * t + t * (3 - a - t) + (3 - a - t) * a)]),
  'M05-E04': ineq('A = x (en grados), B = t, C = 180 − A − B. ¿Cuándo llega la curva al tope?', [1, 179], [0, 3], [{ name: 't', min: 1, max: 178, value: 60 }],
    ['3√3/2', () => (3 * Math.sqrt(3)) / 2],
    ['sen A + sen B + sen C', (A, { t }) => { const r = Math.PI / 180; return 180 - A - t > 0 ? Math.sin(A * r) + Math.sin(t * r) + Math.sin((180 - A - t) * r) : NaN; }]),
  'M05-E07': ineq('a = s y b = t fijos; mueves c = x.', [0, 3], [-1, 12], [{ name: 's', min: 0, max: 2, value: 1 }, { name: 't', min: 0, max: 2, value: 1 }],
    ['a² + b² + c² + 2abc + 1', (c, { s, t }) => s * s + t * t + c * c + 2 * s * t * c + 1], ['2(ab + bc + ca)', (c, { s, t }) => 2 * (s * t + t * c + c * s)]),
  'M05-E11': ineq('a + b + c = 1: a = x, b = t, c = 1 − x − t.', [0, 1], [0, 4], [{ name: 't', min: 0, max: 0.95, value: 0.3 }],
    ['6(a³ + b³ + c³) + 1', (a, { t }) => { const c = 1 - a - t; return c < 0 ? NaN : 6 * (a ** 3 + t ** 3 + c ** 3) + 1; }],
    ['5(a² + b² + c²)', (a, { t }) => { const c = 1 - a - t; return c < 0 ? NaN : 5 * (a * a + t * t + c * c); }]),
  'M05-E12': ineq('b = 1 y c = t fijos; mueves a = x.', [0.01, 5], [0, 2], [{ name: 't', min: 0.05, max: 4, value: 1 }],
    ['suma de las tres fracciones', (a, { t }) => a / Math.sqrt(a * a + 8 * t) + 1 / Math.sqrt(1 + 8 * t * a) + t / Math.sqrt(t * t + 8 * a)], ['1', () => 1]),
  'M03-E09': {
    kind: 'plot', note: 'El polinomio (x − r)(x − s)(x − t) con raíces positivas que mueves. Mira a² − 3b: ¿se vuelve negativo alguna vez?',
    x: [-1, 6], y: [-10, 10],
    params: [{ name: 'r', min: 0, max: 5, value: 1 }, { name: 's', min: 0, max: 5, value: 2 }, { name: 't', min: 0, max: 5, value: 4 }],
    fns: [{ label: 'x³ + ax² + bx + c', f: (x, { r, s, t }) => (x - r) * (x - s) * (x - t), tone: 'amber' }],
    measures: ({ r, s, t }) => { const a = -(r + s + t), b = r * s + s * t + t * r; return [['a', num(a)], ['b', num(b)], ['a² − 3b', num(a * a - 3 * b)]]; },
  },
};
