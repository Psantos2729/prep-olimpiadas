// Medidas de la pizarra. Sin importar nada: scene.ts y store.ts dependen de esto.
export const W = 1200, SHEET = 720, MAX_SHEETS = 20, CELL = 50; // coordenadas fijas: se escala con CSS sin deformar
export type Pt = [number, number];

/** Con cuadrícula, los puntos caen en la intersección más cercana. */
export const snapTo = (p: Pt, on: boolean): Pt => (on ? [Math.round(p[0] / CELL) * CELL, Math.round(p[1] / CELL) * CELL] : p);
