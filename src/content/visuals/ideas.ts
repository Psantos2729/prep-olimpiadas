import { add, circum, cut, dist, foot, mid, ortho, tangentPoint, type P } from '@/features/visual/geo';
import type { Shape, Steps } from '@/features/visual/types';

const board = (f: (r: number, c: number) => number) => Array.from({ length: 8 }, (_, r) => Array.from({ length: 8 }, (_, c) => f(r + 1, c + 1)));
const tri = (A: P, B: P, C: P): Shape[] => [{ seg: [A, B], tone: 'zone' }, { seg: [B, C], tone: 'zone' }, { seg: [C, A], tone: 'zone' }];
const dots = (pts: Record<string, P>, tone: Shape['tone'] = 'zone'): Shape[] => Object.entries(pts).map(([label, dot]) => ({ dot, label, tone }));

// Órtico (M11-E06)
const A: P = [45, 8], B: P = [14, 62], C: P = [86, 62];
const D = foot(A, B, C), E = foot(B, C, A), F = foot(C, A, B), H = ortho(A, B, C);
const orthic: Shape[] = [...tri(A, B, C), { seg: [A, D] }, { seg: [B, E] }, { seg: [C, F] }, ...dots({ A, B, C, D, E, F }), { dot: H, label: 'H', tone: 'red' }];

// Tres colores (M09-E09): u es la unidad en la figura.
const u = 16, P0: P = [50, 40], Q: P = add(P0, [u, 0]), R: P = add(P0, [u / 2, -u * 0.866]), T: P = add(P0, [u * 1.5, -u * 0.866]);
const far: P = add(P0, [u * 1.5, u * 0.866]); // a distancia √3 de P0
const ring = { c: P0, r: dist(P0, far) };
const X = far, Y = cut(ring, { c: far, r: u })[0]; // dos puntos del anillo a distancia 1

// Potencia (M12-E05)
const c1 = { c: [36, 36] as P, r: 18 }, c2 = { c: [62, 36] as P, r: 14 };
const [PA, PB] = cut(c1, c2);
const PP: P = add(PB, [(PB[0] - PA[0]) * 0.9, (PB[1] - PA[1]) * 0.9]);
const power: Shape[] = [{ circle: c1 }, { circle: c2 }, { line: [PA, PB] }, ...dots({ A: PA, B: PB }), { dot: PP, label: 'P', tone: 'red' },
  { seg: [PP, tangentPoint(PP, c1)], tone: 'amber' }, { seg: [PP, tangentPoint(PP, c2)], tone: 'green' },
  ...dots({ C: tangentPoint(PP, c1) }, 'amber'), ...dots({ D: tangentPoint(PP, c2) }, 'green')];

// Torneo (M10-E11): un camino ya armado y un equipo nuevo X.
const row: Record<string, P> = { T1: [12, 50], T2: [37, 50], T3: [62, 50], T4: [87, 50] }, XN: P = [50, 14];
const path: Shape[] = [{ arrow: [row.T1, row.T2], tone: 'amber' }, { arrow: [row.T2, row.T3], tone: 'amber' }, { arrow: [row.T3, row.T4], tone: 'amber' }, ...dots(row)];

export const ideas: Record<string, Steps> = {
  'M09-E04': { frames: [
    { caption: '21 fichas de 1 × 3 cubren 63 casillas; queda 1 para la ficha de 1 × 1. ¿Dónde puede estar?', cells: board(() => 0) },
    { caption: 'Pinta cada casilla según (fila + columna) mod 3. Toda ficha de 1 × 3, acostada o parada, cubre una casilla de cada color.', cells: board((r, c) => ((r + c) % 3) + 1) },
    { caption: 'Cuenta: amarillo tiene 22 casillas, verde y rojo 21. Las 21 fichas cubren 21 de cada color, así que la casilla suelta es amarilla.', cells: board((r, c) => ((r + c) % 3 === 0 ? 1 : 0)) },
    { caption: 'Haz lo mismo con (fila − columna) mod 3: la casilla suelta también tiene que ser de ese color. ¿Qué casillas cumplen las dos cosas?', cells: board((r, c) => (((r - c) % 3) + 3) % 3 === 0 ? 2 : 0) },
  ] },
  'M09-E09': { frames: [
    { caption: 'Supón que no hay dos puntos a distancia 1 del mismo color. Un triángulo equilátero de lado 1 tiene entonces sus 3 vértices de 3 colores distintos.', shapes: [...tri(P0, Q, R), ...dots({ P: P0, Q, R })] },
    { caption: 'Pega otro triángulo equilátero por el lado QR. Las puntas P y T ven los mismos dos colores (los de Q y R), así que tienen el mismo color.', shapes: [...tri(P0, Q, R), ...tri(Q, R, T), { seg: [P0, T], tone: 'red' }, ...dots({ P: P0, Q, R, T })] },
    { caption: 'PT mide √3. Girando el rombo alrededor de P, todo punto a distancia √3 de P tiene el color de P: una circunferencia entera de un solo color.', shapes: [{ circle: ring, tone: 'amber' }, { seg: [P0, far], tone: 'red' }, ...dots({ P: P0 })] },
    { caption: 'Pero esa circunferencia tiene dos puntos a distancia 1 entre sí (su radio √3 es mayor que 1/2). Contradicción.', shapes: [{ circle: ring, tone: 'amber' }, { seg: [X, Y], tone: 'red' }, ...dots({ P: P0, X, Y })] },
  ] },
  'M11-E06': { frames: [
    { caption: 'Las tres alturas y el triángulo órtico DEF. Hay que ver que DH parte en dos el ángulo EDF (y lo mismo en E y F).', shapes: [...orthic, { seg: [D, E], tone: 'amber' }, { seg: [D, F], tone: 'amber' }, { seg: [E, F], tone: 'amber' }] },
    { caption: '∠BDH = ∠BFH = 90°, así que B, D, H, F están en una circunferencia (diámetro BH). Por eso ∠HDF = ∠HBF.', shapes: [...orthic, { circle: circum(B, D, F), tone: 'amber' }, { seg: [D, F], tone: 'amber' }] },
    { caption: 'Igual con C, D, H, E (diámetro CH): ∠HDE = ∠HCE.', shapes: [...orthic, { circle: circum(C, D, E), tone: 'green' }, { seg: [D, E], tone: 'green' }] },
    { caption: 'Y B, C, E, F están en la circunferencia de diámetro BC, así que ∠FBE = ∠FCE. Junta las tres igualdades.', shapes: [...orthic, { circle: { c: mid(B, C), r: dist(B, C) / 2 }, tone: 'red' }] },
  ] },
  'M12-E05': { frames: [
    { caption: 'P está en la recta AB, fuera del segmento. Traza las tangentes PC y PD.', shapes: power },
    { caption: 'Potencia de P respecto a la primera circunferencia: PC² = PA · PB.', shapes: [...power, { circle: c1, tone: 'amber' }] },
    { caption: 'Respecto a la segunda, la recta es la misma: PD² = PA · PB. Compara.', shapes: [...power, { circle: c2, tone: 'green' }] },
  ] },
  'M10-E11': { frames: [
    { caption: 'Inducción: supón que ya tienes un camino T1 → T2 → T3 → T4 con todos los equipos menos uno, X.', shapes: [...path, { dot: XN, label: 'X', tone: 'red' }] },
    { caption: 'Si X le ganó a T1, va al principio. Si T4 le ganó a X, va al final.', shapes: [...path, { arrow: [XN, row.T1], tone: 'green' }, { arrow: [row.T4, XN], tone: 'green' }, { dot: XN, label: 'X', tone: 'red' }] },
    { caption: 'Si no, T1 le ganó a X y X le ganó a T4. Busca el primer equipo que perdió con X: el anterior le ganó a X, y X cabe justo entre los dos.', shapes: [...path, { arrow: [row.T2, XN], tone: 'green' }, { arrow: [XN, row.T3], tone: 'green' }, { dot: XN, label: 'X', tone: 'red' }] },
  ] },
};
