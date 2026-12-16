import {
  angle, circum, cut, deg, dist, excenterA, fmt, foot, incenter, inradius, mid, ortho, reflect, secondCut, sub, add,
  tangentLen, tangentPoint, type P,
} from '@/features/visual/geo';
import type { GeoVisual, Shape } from '@/features/visual/types';

const TRI: Record<string, P> = { A: [45, 10], B: [15, 60], C: [85, 60] };
const SMALL: Record<string, P> = { A: [48, 28], B: [38, 44], C: [62, 44] };
const tri = (A: P, B: P, C: P): Shape[] => [{ seg: [A, B], tone: 'zone' }, { seg: [B, C], tone: 'zone' }, { seg: [C, A], tone: 'zone' }];
/** Ángulo entre las rectas PQ y RS, entre 0° y 90°. */
const between = (p: P, q: P, r: P, s: P) => { const t = angle(add(p, sub(q, p)), p, add(p, sub(s, r))); return Math.min(t, 180 - t); };

/** Dos circunferencias que se cortan en P y Q, y una recta por P que gira con el punto D. */
function twoCircles(note: string, measures: (q: P, a: P, b: P) => [string, string][]): GeoVisual {
  const parts = (p: Record<string, P>) => {
    const c1 = { c: p.O1, r: 20 }, c2 = { c: p.O2, r: 17 };
    const [P0, Q] = cut(c1, c2);
    if (!P0) return { c1, c2 };
    const d = sub(p.D, P0);
    return { c1, c2, P0, Q, A: secondCut(c1, P0, d), B: secondCut(c2, P0, d) };
  };
  return {
    kind: 'geo', note,
    points: { O1: [36, 40], O2: [64, 40], D: [94, 28] },
    draw: (p) => {
      const { c1, c2, P0, Q, A, B } = parts(p);
      const base: Shape[] = [{ circle: c1 }, { circle: c2 }];
      if (!P0 || !Q || !A || !B) return base;
      return [...base, { line: [P0, p.D] }, { seg: [Q, A], tone: 'amber' }, { seg: [Q, B], tone: 'amber' }, { seg: [A, B], tone: 'zone' },
        { dot: P0, label: 'P' }, { dot: Q, label: 'Q', tone: 'amber' }, { dot: A, label: 'A', tone: 'zone' }, { dot: B, label: 'B', tone: 'zone' }];
    },
    measures: (p) => {
      const { Q, A, B } = parts(p);
      return Q && A && B ? measures(Q, A, B) : [['Las circunferencias', 'no se cortan: acerca O1 y O2']];
    },
  };
}

export const geometry: Record<string, GeoVisual> = {
  'M11-E05': twoCircles('Mueve D para girar la recta por P. Mira el ángulo AQB: ¿cambia? Luego mueve O1 u O2.',
    (Q, A, B) => [['∠AQB', deg(angle(A, Q, B))]]),
  'M13-E06': twoCircles('Mueve D para girar la recta: el triángulo QAB cambia de tamaño, pero mira sus ángulos.',
    (Q, A, B) => [['∠QAB', deg(angle(Q, A, B))], ['∠QBA', deg(angle(Q, B, A))], ['∠AQB', deg(angle(A, Q, B))]]),
  'M11-E06': {
    kind: 'geo', note: 'Las alturas de ABC y el triángulo órtico DEF (amarillo). Compara los dos ángulos en cada vértice de DEF.',
    points: TRI,
    draw: ({ A, B, C }) => {
      const D = foot(A, B, C), E = foot(B, C, A), F = foot(C, A, B), H = ortho(A, B, C);
      return [...tri(A, B, C), { seg: [A, D] }, { seg: [B, E] }, { seg: [C, F] },
        { seg: [D, E], tone: 'amber' }, { seg: [E, F], tone: 'amber' }, { seg: [F, D], tone: 'amber' },
        { dot: D, label: 'D', tone: 'amber' }, { dot: E, label: 'E', tone: 'amber' }, { dot: F, label: 'F', tone: 'amber' }, { dot: H, label: 'H', tone: 'red' }];
    },
    measures: ({ A, B, C }) => {
      const D = foot(A, B, C), E = foot(B, C, A), F = foot(C, A, B), H = ortho(A, B, C);
      return [['∠EDH', deg(angle(E, D, H))], ['∠HDF', deg(angle(H, D, F))], ['∠DEH', deg(angle(D, E, H))], ['∠HEF', deg(angle(H, E, F))]];
    },
  },
  'M11-E09': {
    kind: 'geo', note: 'AH (altura) y AO (al circuncentro). Compara ∠BAH con ∠OAC mientras deformas el triángulo.',
    points: TRI,
    draw: ({ A, B, C }) => {
      const o = circum(A, B, C), H = ortho(A, B, C);
      return [...tri(A, B, C), { circle: o }, { seg: [A, foot(A, B, C)], tone: 'amber' }, { seg: [A, o.c], tone: 'green' },
        { dot: H, label: 'H', tone: 'amber' }, { dot: o.c, label: 'O', tone: 'green' }];
    },
    measures: ({ A, B, C }) => [['∠BAH', deg(angle(B, A, ortho(A, B, C)))], ['∠OAC', deg(angle(circum(A, B, C).c, A, C))]],
  },
  'M11-E11': {
    kind: 'geo', note: 'Las alturas AD y BE se cortan en H. La circunferencia amarilla (diámetro AB) pasa por D y E. ¿CH es perpendicular a AB?',
    points: TRI,
    draw: ({ A, B, C }) => {
      const D = foot(A, B, C), E = foot(B, C, A), H = ortho(A, B, C);
      return [...tri(A, B, C), { seg: [A, D] }, { seg: [B, E] }, { line: [C, H], tone: 'red' }, { circle: { c: mid(A, B), r: dist(A, B) / 2 }, tone: 'amber' },
        { dot: D, label: 'D' }, { dot: E, label: 'E' }, { dot: H, label: 'H', tone: 'red' }];
    },
    measures: ({ A, B, C }) => [['∠ADB', deg(angle(A, foot(A, B, C), B))], ['∠AEB', deg(angle(A, foot(B, C, A), B))],
      ['ángulo entre CH y AB', deg(between(C, ortho(A, B, C), A, B))]],
  },
  'M12-E11': {
    kind: 'geo', note: 'Los excentros forman el triángulo grande. Mira los ángulos en A, B y C: ¿qué son AI_A, BI_B y CI_C?',
    points: SMALL,
    draw: ({ A, B, C }) => {
      const IA = excenterA(A, B, C), IB = excenterA(B, C, A), IC = excenterA(C, A, B), I = incenter(A, B, C);
      return [...tri(A, B, C), { seg: [IA, IB], tone: 'amber' }, { seg: [IB, IC], tone: 'amber' }, { seg: [IC, IA], tone: 'amber' },
        { seg: [IA, A] }, { seg: [IB, B] }, { seg: [IC, C] }, { dot: I, label: 'I', tone: 'red' },
        { dot: IA, label: 'I_A', tone: 'amber' }, { dot: IB, label: 'I_B', tone: 'amber' }, { dot: IC, label: 'I_C', tone: 'amber' }];
    },
    measures: ({ A, B, C }) => {
      const IA = excenterA(A, B, C), IB = excenterA(B, C, A), IC = excenterA(C, A, B);
      return [['∠I_A A I_B', deg(angle(IA, A, IB))], ['∠I_B B I_C', deg(angle(IB, B, IC))], ['∠I_C C I_A', deg(angle(IC, C, IA))]];
    },
  },
  'M12-E07': {
    kind: 'geo', note: 'I e I_A están sobre la bisectriz desde A. Compara los dos productos.',
    points: SMALL,
    draw: ({ A, B, C }) => {
      const I = incenter(A, B, C), IA = excenterA(A, B, C);
      return [...tri(A, B, C), { seg: [A, IA], tone: 'amber' }, { circle: { c: I, r: inradius(A, B, C) } }, { dot: I, label: 'I', tone: 'amber' }, { dot: IA, label: 'I_A', tone: 'amber' }];
    },
    measures: ({ A, B, C }) => [['AI · AI_A', fmt(dist(A, incenter(A, B, C)) * dist(A, excenterA(A, B, C)))], ['AB · AC', fmt(dist(A, B) * dist(A, C))]],
  },
  'M12-E12': {
    kind: 'geo', note: 'Circunscrita (verde) e inscrita (amarilla). Compara OI² con R² − 2Rr al deformar el triángulo.',
    points: TRI,
    draw: ({ A, B, C }) => {
      const o = circum(A, B, C), I = incenter(A, B, C);
      return [...tri(A, B, C), { circle: o, tone: 'green' }, { circle: { c: I, r: inradius(A, B, C) }, tone: 'amber' }, { seg: [o.c, I], tone: 'red' },
        { dot: o.c, label: 'O', tone: 'green' }, { dot: I, label: 'I', tone: 'amber' }];
    },
    measures: ({ A, B, C }) => {
      const o = circum(A, B, C), r = inradius(A, B, C);
      return [['OI²', fmt(dist(o.c, incenter(A, B, C)) ** 2)], ['R² − 2Rr', fmt(o.r ** 2 - 2 * o.r * r)], ['R', fmt(o.r)], ['r', fmt(r)]];
    },
  },
  'M13-E03': {
    kind: 'geo', note: 'D toca el incírculo, E el excírculo opuesto a A, M es el punto medio de BC. Compara BD con CE y mira MI y AE.',
    points: { A: [40, 12], B: [20, 40], C: [70, 40] },
    draw: ({ A, B, C }) => {
      const I = incenter(A, B, C), IA = excenterA(A, B, C), D = foot(I, B, C), E = foot(IA, B, C), M = mid(B, C);
      return [...tri(A, B, C), { circle: { c: I, r: dist(I, D) } }, { circle: { c: IA, r: dist(IA, E) } },
        { line: [M, I], tone: 'green' }, { seg: [A, E], tone: 'amber' },
        { dot: I, label: 'I', tone: 'green' }, { dot: D, label: 'D' }, { dot: E, label: 'E', tone: 'amber' }, { dot: M, label: 'M', tone: 'green' }];
    },
    measures: ({ A, B, C }) => {
      const I = incenter(A, B, C), E = foot(excenterA(A, B, C), B, C);
      return [['BD', fmt(dist(B, foot(I, B, C)))], ['CE', fmt(dist(C, E))], ['ángulo entre MI y AE', deg(between(mid(B, C), I, A, E))]];
    },
  },
  'M14-E06': {
    kind: 'geo', note: 'H′ es el reflejo de H en M, y A′ el punto opuesto a A en la circunscrita. ¿Coinciden siempre?',
    points: TRI,
    draw: ({ A, B, C }) => {
      const o = circum(A, B, C), H = ortho(A, B, C), M = mid(B, C), H2 = reflect(H, M), A2 = reflect(A, o.c);
      return [...tri(A, B, C), { circle: o }, { seg: [H, H2], tone: 'amber' }, { seg: [A, A2], tone: 'green' },
        { dot: H, label: 'H', tone: 'amber' }, { dot: M, label: 'M' }, { dot: A2, label: 'A′', tone: 'green' }, { dot: H2, label: 'H′', tone: 'amber' }];
    },
    measures: ({ A, B, C }) => [['distancia H′A′', fmt(dist(reflect(ortho(A, B, C), mid(B, C)), reflect(A, circum(A, B, C).c)), 2)]],
  },
  'M12-E05': {
    kind: 'geo', note: 'P se mueve sobre la recta AB (arrastra X). Compara las dos tangentes con PA · PB.',
    points: { O1: [38, 38], O2: [64, 38], X: [50, 66] },
    draw: ({ O1, O2, X }) => {
      const c1 = { c: O1, r: 18 }, c2 = { c: O2, r: 14 }, [A, B] = cut(c1, c2);
      if (!A || !B) return [{ circle: c1 }, { circle: c2 }];
      const P = foot(X, A, B);
      return [{ circle: c1 }, { circle: c2 }, { line: [A, B] }, { seg: [P, tangentPoint(P, c1)], tone: 'amber' }, { seg: [P, tangentPoint(P, c2)], tone: 'green' },
        { dot: A, label: 'A' }, { dot: B, label: 'B' }, { dot: P, label: 'P', tone: 'red' },
        { dot: tangentPoint(P, c1), label: 'C', tone: 'amber' }, { dot: tangentPoint(P, c2), label: 'D', tone: 'green' }];
    },
    measures: ({ O1, O2, X }) => {
      const c1 = { c: O1, r: 18 }, c2 = { c: O2, r: 14 }, [A, B] = cut(c1, c2);
      if (!A || !B) return [['Las circunferencias', 'no se cortan: acerca O1 y O2']];
      const P = foot(X, A, B);
      return [['PC', fmt(tangentLen(P, c1))], ['PD', fmt(tangentLen(P, c2))], ['√(PA · PB)', fmt(Math.sqrt(dist(P, A) * dist(P, B)))]];
    },
  },
};
