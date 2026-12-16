import type { Circle, P } from './geo';

type Tone = { tone?: 'zone' | 'amber' | 'green' | 'red' | 'muted' };
/** Lo que dibuja una figura: segmento, flecha (de un grafo dirigido), recta extendida, circunferencia o punto con nombre. */
export type Shape = Tone & ({ seg: [P, P] } | { arrow: [P, P] } | { line: [P, P] } | { circle: Circle } | { dot: P; label: string });
type Pts = Record<string, P>;

/** Figura de geometría: `points` se arrastran; `draw` y `measures` se recalculan al moverlos. */
export interface GeoVisual {
  kind: 'geo';
  note: string; // qué mirar
  points: Pts; // posición inicial en una caja de 100 × 70
  draw: (p: Pts) => Shape[];
  measures: (p: Pts) => [string, string][];
}

/** Tabla de casos pequeños: una fila por n, de `from` hasta donde llegue el deslizador. */
export interface CasesVisual {
  kind: 'cases';
  note: string;
  from: number;
  to: number;
  columns: string[];
  row: (n: number) => (string | number)[];
}

/** Tablero: tocar una casilla la cambia de color (0 = vacía). `check` comenta lo que llevas. */
export interface GridVisual {
  kind: 'grid';
  note: string;
  rows: number;
  cols: number;
  colors: number; // cuántos colores además de vacío (1 a 3)
  presets?: { label: string; fill: (r: number, c: number) => number }[]; // r, c desde 1
  check?: (cells: number[][]) => string;
}

/** Gráfica de funciones de x con deslizadores para los parámetros (las demás variables de una desigualdad). */
export interface PlotVisual {
  kind: 'plot';
  note: string;
  x: [number, number];
  y: [number, number];
  params: { name: string; min: number; max: number; value: number }[];
  fns: { label: string; f: (x: number, p: Record<string, number>) => number; tone?: Shape['tone'] }[];
  measures?: (p: Record<string, number>) => [string, string][];
}

export type Visual = GeoVisual | CasesVisual | GridVisual | PlotVisual;

/** La idea paso a paso: cuadros fijos con figura (`shapes`) o tablero (`cells`, colores como en GridVisual). Cuenta como pista. */
export interface Steps {
  frames: { caption: string; shapes?: Shape[]; cells?: number[][] }[];
}
