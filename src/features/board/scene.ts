// La pizarra como lista de trazos (no como imagen): pesa poco, se ve nítida con zoom y la goma quita trazos enteros.
import { CELL, SHEET, W, type Pt } from './draw';

export type Shape = { g?: number } & ( // g: grupo. Una figura y sus nombres se mueven juntos con la mano
  | { t: 'pen'; c: string; w: number; pts: number[] } // x0, y0, x1, y1, …
  | { t: 'line'; c: string; w: number; a: Pt; b: Pt }
  | { t: 'circle'; c: string; w: number; a: Pt; b: Pt } // centro a, pasa por b
  | { t: 'point'; c: string; p: Pt; name: string; out?: Pt } // out: hacia dónde va el nombre
  | { t: 'text'; c: string; p: Pt; s: string });
export type Scene = { h: number; shapes: Shape[] };

export const EMPTY: Scene = { h: SHEET, shapes: [] };
const FONT = '"Crimson Pro", Georgia, serif', LINE = 40;

export function drawShape(ctx: CanvasRenderingContext2D, s: Shape) {
  ctx.strokeStyle = ctx.fillStyle = s.c;
  ctx.lineCap = ctx.lineJoin = 'round';
  ctx.beginPath();
  if (s.t === 'pen') {
    ctx.lineWidth = s.w;
    ctx.moveTo(s.pts[0], s.pts[1]);
    for (let i = 2; i < s.pts.length; i += 2) ctx.lineTo(s.pts[i], s.pts[i + 1]);
    if (s.pts.length === 2) ctx.lineTo(s.pts[0] + 0.1, s.pts[1]); // un toque deja un punto
    ctx.stroke();
  } else if (s.t === 'line') {
    ctx.lineWidth = s.w;
    ctx.moveTo(...s.a);
    ctx.lineTo(...s.b);
    ctx.stroke();
  } else if (s.t === 'circle') {
    ctx.lineWidth = s.w;
    ctx.arc(s.a[0], s.a[1], radius(s), 0, 2 * Math.PI);
    ctx.stroke();
    ctx.fillRect(s.a[0] - 4, s.a[1] - 4, 8, 8); // el centro queda marcado
  } else if (s.t === 'point') {
    ctx.arc(s.p[0], s.p[1], 7, 0, 2 * Math.PI);
    ctx.fill();
    ctx.font = `italic 34px ${FONT}`;
    ctx.textBaseline = 'middle';
    ctx.textAlign = 'center';
    ctx.fillText(s.name, ...labelAt(s));
    ctx.textAlign = 'left';
  } else {
    ctx.font = `34px ${FONT}`;
    ctx.textBaseline = 'middle';
    s.s.split('\n').forEach((line, i) => ctx.fillText(line, s.p[0], s.p[1] + i * LINE));
  }
}

/** Centro del nombre de un punto: arriba a la derecha, o hacia afuera del triángulo. */
export const labelAt = ({ p, out = [0.65, -0.75] }: { p: Pt; out?: Pt }): Pt => [p[0] + out[0] * 32, p[1] + out[1] * 32];

/** Pinta toda la escena; `scale` = píxeles reales por unidad (zoom × pantalla), así el zoom no pixela. */
export function render(c: HTMLCanvasElement, scene: Scene, scale: number) {
  const ctx = c.getContext('2d');
  if (!ctx) return;
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.clearRect(0, 0, c.width, c.height);
  ctx.setTransform(scale, 0, 0, scale, 0, 0);
  for (const s of scene.shapes) drawShape(ctx, s);
}

/** Píxeles por unidad: más con zoom y pantallas finas, con tope para no pasar el máximo de un canvas. */
export const scaleFor = (zoom: number, h: number, dpr = globalThis.devicePixelRatio || 1) =>
  Math.max(0.5, Math.min(zoom * dpr, 4, 16000 / h, Math.sqrt(64e6 / (W * h))));

const radius = (s: { a: Pt; b: Pt }) => Math.hypot(s.b[0] - s.a[0], s.b[1] - s.a[1]);
function segDist([x, y]: Pt, ax: number, ay: number, bx: number, by: number) {
  const dx = bx - ax, dy = by - ay, len = dx * dx + dy * dy;
  const t = len ? Math.max(0, Math.min(1, ((x - ax) * dx + (y - ay) * dy) / len)) : 0;
  return Math.hypot(x - ax - t * dx, y - ay - t * dy);
}

/** ¿La goma en p (con radio r) toca este trazo? */
export function hits(s: Shape, p: Pt, r: number): boolean {
  if (s.t === 'pen') {
    if (s.pts.length === 2) return Math.hypot(p[0] - s.pts[0], p[1] - s.pts[1]) <= r + s.w / 2;
    for (let i = 2; i < s.pts.length; i += 2) if (segDist(p, s.pts[i - 2], s.pts[i - 1], s.pts[i], s.pts[i + 1]) <= r + s.w / 2) return true;
    return false;
  }
  if (s.t === 'line') return segDist(p, ...s.a, ...s.b) <= r + s.w / 2;
  if (s.t === 'circle') return Math.abs(Math.hypot(p[0] - s.a[0], p[1] - s.a[1]) - radius(s)) <= r + s.w / 2;
  if (s.t === 'point') return Math.hypot(p[0] - s.p[0], p[1] - s.p[1]) <= r + 10;
  const [x0, y0, x1, y1] = boxOf(s);
  return p[0] >= x0 - r && p[0] <= x1 + r && p[1] >= y0 - r && p[1] <= y1 + r;
}

export type Box = [number, number, number, number]; // x0, y0, x1, y1
const coords = (s: Shape) => (s.t === 'pen' ? s.pts : s.t === 'line' || s.t === 'circle' ? [...s.a, ...s.b] : s.p);

/** Caja que ocupa un trazo. */
export function boxOf(s: Shape): Box {
  if (s.t === 'text') {
    // shortcut: ancho del texto estimado (17 px por letra), medirlo con measureText si borrar o mover texto falla
    const lines = s.s.split('\n');
    return [s.p[0], s.p[1] - LINE / 2, s.p[0] + Math.max(...lines.map((l) => l.length)) * 17, s.p[1] + (lines.length - 0.5) * LINE];
  }
  if (s.t === 'point') {
    const [x, y] = labelAt(s), half = s.name.length * 10;
    return [Math.min(s.p[0] - 7, x - half), Math.min(s.p[1] - 7, y - 18), Math.max(s.p[0] + 7, x + half), Math.max(s.p[1] + 7, y + 18)];
  }
  if (s.t === 'circle') return [s.a[0] - radius(s), s.a[1] - radius(s), s.a[0] + radius(s), s.a[1] + radius(s)];
  const v = coords(s);
  let [x0, y0, x1, y1]: Box = [v[0], v[1], v[0], v[1]];
  for (let i = 2; i < v.length; i += 2) {
    x0 = Math.min(x0, v[i]); x1 = Math.max(x1, v[i]);
    y0 = Math.min(y0, v[i + 1]); y1 = Math.max(y1, v[i + 1]);
  }
  return [x0, y0, x1, y1];
}
/** El mismo trazo, corrido. */
export function shift(s: Shape, dx: number, dy: number): Shape {
  const m = ([x, y]: Pt): Pt => [x + dx, y + dy];
  if (s.t === 'pen') return { ...s, pts: s.pts.map((n, i) => n + (i % 2 ? dy : dx)) };
  return s.t === 'line' || s.t === 'circle' ? { ...s, a: m(s.a), b: m(s.b) } : { ...s, p: m(s.p) };
}
/** ¿Está puesto sobre las intersecciones de la cuadrícula? */
export const onGrid = (s: Shape) => coords(s).every((n) => n % CELL === 0);

const isPt = (p: unknown) => Array.isArray(p) && p.length === 2 && p.every(Number.isFinite);
const isShape = (s: unknown): s is Shape => {
  if (typeof s !== 'object' || s === null) return false;
  const v = s as Record<string, unknown>;
  if (typeof v.c !== 'string') return false;
  if (v.t === 'pen') return Number.isFinite(v.w) && Array.isArray(v.pts) && v.pts.length >= 2 && v.pts.length % 2 === 0 && v.pts.every(Number.isFinite);
  if (v.t === 'line' || v.t === 'circle') return Number.isFinite(v.w) && isPt(v.a) && isPt(v.b);
  if (v.t === 'point') return isPt(v.p) && typeof v.name === 'string' && (v.out === undefined || isPt(v.out));
  return v.t === 'text' && isPt(v.p) && typeof v.s === 'string';
};

/** Valida una escena de un respaldo; null si no lo es (por ejemplo, una pizarra vieja guardada como imagen). */
export function parseScene(v: unknown): Scene | null {
  if (typeof v !== 'object' || v === null) return null;
  const { h, shapes } = v as { h?: unknown; shapes?: unknown };
  if (typeof h !== 'number' || h < SHEET || h % SHEET !== 0 || !Array.isArray(shapes) || !shapes.every(isShape)) return null;
  return { h, shapes };
}

/** La escena como PNG con fondo oscuro (y la cuadrícula si está puesta), para descargar o copiar. */
export function exportPng(scene: Scene, grid: boolean): Promise<Blob> {
  const out = Object.assign(document.createElement('canvas'), { width: W, height: scene.h });
  const ctx = out.getContext('2d')!;
  ctx.fillStyle = '#0e0c12';
  ctx.fillRect(0, 0, W, scene.h);
  if (grid) {
    ctx.strokeStyle = '#2a2532';
    ctx.lineWidth = 1;
    for (let x = 0; x <= W; x += CELL) ctx.strokeRect(x, -1, 0, scene.h + 2);
    for (let y = 0; y <= scene.h; y += CELL) ctx.strokeRect(-1, y, W + 2, 0);
  }
  for (const s of scene.shapes) drawShape(ctx, s);
  return new Promise((ok, bad) => out.toBlob((b) => (b ? ok(b) : bad(new Error('sin imagen'))), 'image/png'));
}
