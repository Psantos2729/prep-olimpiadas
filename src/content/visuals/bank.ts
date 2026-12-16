import {
  add, angle, between, centroid, circum, cut, deg, dist, fmt, foot, incenter, lineCut, mid, ortho, perp, reflect,
  secondCut, sub, toLine, unit, type P,
} from '@/features/visual/geo';
import type { GeoVisual, Shape } from '@/features/visual/types';

// Figuras para problemas del banco de olimpiadas pasadas (ids como 'IMO-2004-P1').
const TRI: Record<string, P> = { A: [45, 10], B: [15, 60], C: [85, 60] };
const tri = (A: P, B: P, C: P): Shape[] => [{ seg: [A, B], tone: 'zone' }, { seg: [B, C], tone: 'zone' }, { seg: [C, A], tone: 'zone' }];
const dots = (pts: Record<string, P>, tone: Shape['tone'] = 'zone'): Shape[] => Object.entries(pts).map(([label, dot]) => ({ dot, label, tone }));
const geo = (note: string, points: Record<string, P>, build: (p: Record<string, P>) => { shapes: Shape[]; measures: [string, string][] }): GeoVisual =>
  ({ kind: 'geo', note, points, draw: (p) => build(p).shapes, measures: (p) => build(p).measures });

/** W sobre el segmento BC: la proyección del punto que arrastras. */
const onBC = (w: P, B: P, C: P) => { const f = foot(w, B, C), t = Math.max(0.05, Math.min(0.95, dist(B, f) / dist(B, C))); return add(B, [(C[0] - B[0]) * t, (C[1] - B[1]) * t] as P); };

export const bankVisuals: Record<string, GeoVisual> = {
  'IMO-2004-P1': geo('R es el corte de las dos bisectrices. Mira el segundo corte K de las dos circunferencias: ¿a qué distancia queda de BC?', TRI, ({ A, B, C }) => {
    const M = foot(C, A, B), N = foot(B, A, C), O = mid(B, C);
    const R = lineCut(A, add(A, add(unit(sub(B, A)), unit(sub(C, A)))), O, add(O, add(unit(sub(M, O)), unit(sub(N, O)))));
    const c1 = circum(B, M, R), c2 = circum(C, N, R), K = cut(c1, c2).sort((x, y) => dist(y, R) - dist(x, R))[0] ?? R;
    return { shapes: [...tri(A, B, C), { circle: { c: O, r: dist(B, C) / 2 } }, { seg: [A, R] }, { seg: [O, R] }, { circle: c1, tone: 'amber' }, { circle: c2, tone: 'green' },
      ...dots({ M, N, O }), { dot: R, label: 'R', tone: 'red' }, { dot: K, label: 'K', tone: 'red' }], measures: [['distancia de K a BC', fmt(toLine(K, B, C), 2)]] };
  }),
  'IMO-2008-P1': geo('Las tres circunferencias con centro en los puntos medios que pasan por H. Mira las distancias de los seis puntos al centro de la circunferencia por A₁, A₂, B₁.', TRI, ({ A, B, C }) => {
    const H = ortho(A, B, C);
    const two = (p: P, q: P) => { const m = mid(p, q), u = unit(sub(q, p)), r = dist(m, H); return [add(m, [u[0] * r, u[1] * r] as P), sub(m, [u[0] * r, u[1] * r] as P), m] as const; };
    const [A1, A2, Ma] = two(B, C), [B1, B2, Mb] = two(C, A), [C1, C2, Mc] = two(A, B), o = circum(A1, A2, B1);
    const ds = [A1, A2, B1, B2, C1, C2].map((x) => dist(x, o.c));
    return { shapes: [...tri(A, B, C), { line: [B, C] }, { line: [C, A] }, { line: [A, B] }, ...[Ma, Mb, Mc].map((m) => ({ circle: { c: m, r: dist(m, H) } })),
      { circle: o, tone: 'amber' }, ...dots({ A1, A2, B1, B2, C1, C2 }, 'amber'), { dot: H, label: 'H', tone: 'red' }],
      measures: [['distancia al centro, mín.', fmt(Math.min(...ds), 2)], ['máx.', fmt(Math.max(...ds), 2)]] };
  }),
  'IMO-2013-P4': geo('Mueve W sobre BC. X e Y son los opuestos de W en las dos circunferencias. Mira el ángulo entre HX y HY.', { ...TRI, W: [55, 60] }, ({ A, B, C, W: w }) => {
    const W = onBC(w, B, C), H = ortho(A, B, C), M = foot(B, A, C), N = foot(C, A, B);
    const o1 = circum(B, W, N), o2 = circum(C, W, M), X = reflect(W, o1.c), Y = reflect(W, o2.c);
    return { shapes: [...tri(A, B, C), { circle: o1, tone: 'amber' }, { circle: o2, tone: 'green' }, { line: [X, Y], tone: 'red' },
      ...dots({ M, N }), { dot: W, label: 'W′', tone: 'red' }, { dot: X, label: 'X', tone: 'amber' }, { dot: Y, label: 'Y', tone: 'green' }, { dot: H, label: 'H', tone: 'red' }],
      measures: [['ángulo entre HX y HY', deg(between(H, X, H, Y))]] };
  }),
  'OIM-2023-P4': geo('B y C quedan fijos (puedes moverlos), mueve A. Busca los puntos donde la suma da 180°: ¿qué forma tienen?', TRI, ({ A, B, C }) => {
    const G = centroid(A, B, C);
    return { shapes: [...tri(A, B, C), { seg: [B, G], tone: 'amber' }, { seg: [C, G], tone: 'amber' }, { dot: G, label: 'G', tone: 'amber' }],
      measures: [['∠BAC + ∠BGC', deg(angle(B, A, C) + angle(B, G, C))]] };
  }),
  'OIM-2024-P2': geo('Mueve D sobre BC (cerca de B). R es el segundo corte de las dos circunferencias y K el punto medio de AR.', { ...TRI, D: [35, 60] }, ({ A, B, C, D: d }) => {
    const D = onBC(d, B, C), M = mid(A, B), N = mid(A, C), P0 = lineCut(D, M, A, C), Q = lineCut(D, N, A, B);
    const c1 = circum(P0, A, Q), c2 = circum(A, M, N), R = cut(c1, c2).sort((x, y) => dist(y, A) - dist(x, A))[0] ?? A, K = mid(A, R);
    return { shapes: [...tri(A, B, C), { line: [D, M] }, { line: [D, N] }, { circle: c1, tone: 'amber' }, { circle: c2, tone: 'green' }, { seg: [M, K], tone: 'red' }, { seg: [N, K], tone: 'red' },
      ...dots({ M, N, P: P0, Q }), { dot: D, label: 'D', tone: 'red' }, { dot: R, label: 'R', tone: 'amber' }, { dot: K, label: 'K', tone: 'red' }],
      measures: [['∠MKN', deg(angle(M, K, N))], ['2∠BAC', deg(2 * angle(B, A, C))]] };
  }),
  'OMCC-2019-P3': geo('Las dos perpendiculares (rojas) se cortan en X. ¿Queda X sobre la altura AD?', TRI, ({ A, B, C }) => {
    const D = foot(A, B, C), Q = reflect(A, circum(A, B, C).c), E = mid(D, Q), M = mid(A, B), N = mid(A, C);
    const X = lineCut(M, add(M, perp(sub(E, M))), N, add(N, perp(sub(E, N))));
    return { shapes: [...tri(A, B, C), { circle: circum(A, B, C) }, { line: [A, D] }, { seg: [D, Q] }, { seg: [E, M], tone: 'amber' }, { seg: [E, N], tone: 'amber' },
      { line: [M, X], tone: 'red' }, { line: [N, X], tone: 'red' }, ...dots({ D, Q, E, M, N }), { dot: X, label: 'X', tone: 'red' }],
      measures: [['distancia de X a AD', fmt(toLine(X, A, D), 2)]] };
  }),
  'OMCC-2022-P3': geo('P está en AB con PH = PD. ¿Está P en la circunferencia por B, D y O?', TRI, ({ A, B, C }) => {
    const H = ortho(A, B, C), O = circum(A, B, C).c, D = lineCut(A, O, B, H), m = mid(H, D), P0 = lineCut(A, B, m, add(m, perp(sub(D, H)))), o = circum(B, D, O);
    return { shapes: [...tri(A, B, C), { line: [A, O] }, { line: [B, H] }, { seg: [P0, H], tone: 'amber' }, { seg: [P0, D], tone: 'amber' }, { circle: o, tone: 'green' },
      ...dots({ H, O, D }), { dot: P0, label: 'P', tone: 'red' }],
      measures: [['PH', fmt(dist(P0, H))], ['PD', fmt(dist(P0, D))], ['distancia de P a la circunferencia', fmt(Math.abs(dist(P0, o.c) - o.r), 2)]] };
  }),
  'OMCC-2024-P4': geo('Compara los ángulos del triángulo IEF (amarillo) con los de ABC.', { A: [40, 8], B: [12, 48], C: [80, 48] }, ({ A, B, C }) => {
    const I = incenter(A, B, C), G = circum(A, B, C), D = secondCut(G, A, sub(I, A));
    const P0 = lineCut(I, add(I, sub(C, B)), A, B), Q = lineCut(I, add(I, sub(C, B)), A, C), E = lineCut(P0, D, B, C), F = lineCut(Q, D, B, C);
    return { shapes: [...tri(A, B, C), { circle: G }, { seg: [A, D] }, { seg: [P0, Q] }, { line: [P0, D] }, { line: [Q, D] }, ...tri(I, E, F).map((s) => ({ ...s, tone: 'amber' as const })),
      ...dots({ D, P: P0, Q }), ...dots({ I, E, F }, 'amber')],
      measures: [['∠A, ∠B, ∠C', [A, B, C].map((x, k, v) => deg(angle(v[(k + 2) % 3], x, v[(k + 1) % 3]))).join(' · ')],
        ['∠I, ∠E, ∠F', [I, E, F].map((x, k, v) => deg(angle(v[(k + 2) % 3], x, v[(k + 1) % 3]))).join(' · ')]] };
  }),
  'PERU-2017-P5': geo('X está en BO y QX es paralela a OC. ¿Quedan X y los puntos medios de AB y AC en una recta?', TRI, ({ A, B, C }) => {
    const O = circum(A, B, C).c, Q = foot(B, A, C), X = lineCut(Q, add(Q, sub(C, O)), B, O), M = mid(A, B), N = mid(A, C);
    return { shapes: [...tri(A, B, C), { seg: [B, Q] }, { line: [B, O] }, { seg: [O, C] }, { line: [Q, X], tone: 'amber' }, { line: [M, N], tone: 'green' },
      ...dots({ O, Q, M, N }), { dot: X, label: 'X', tone: 'red' }],
      measures: [['distancia de X a la recta de los puntos medios', fmt(toLine(X, M, N), 2)]] };
  }),
};
