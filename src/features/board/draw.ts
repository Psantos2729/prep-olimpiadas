// Dibujo y guardado de la pizarra, sin React.
import { boardChannel, boardStore, dataUrlToBlob, migrateLocal } from './store';

export const W = 1200, SHEET = 720, MAX_SHEETS = 20, CELL = 50; // ancho fijo: se escala con CSS sin deformar
export type Pt = [number, number];
export type Snap = { data: ImageData; h: number };

// Una vez por carga de la app: mover las pizarras viejas de localStorage y pedir que el navegador no las borre solo.
let ready: Promise<void> | null = null;
export const prepare = () => (ready ??= migrateLocal(boardStore(), dataUrlToBlob).catch(() => {}).then(() => void navigator.storage?.persist?.()));

/** Guarda el dibujo y avisa a las otras ventanas; false si no se pudo (sin espacio o sin IndexedDB). */
export async function persist(id: string, c: HTMLCanvasElement | null): Promise<boolean> {
  if (!c) return true;
  const blob = await new Promise<Blob | null>((ok) => c.toBlob(ok, 'image/png'));
  try {
    await boardStore().set(id, blob!);
    boardChannel().postMessage(id);
    return true;
  } catch {
    return false;
  }
}

/** Pinta una imagen guardada o un estado del historial; null deja la pizarra en blanco. */
export function paintOn(c: HTMLCanvasElement | null, img: HTMLImageElement | ImageData | null) {
  const ctx = c?.getContext('2d');
  if (!c || !ctx) return;
  ctx.clearRect(0, 0, W, c.height);
  if (img instanceof ImageData) ctx.putImageData(img, 0, 0);
  else if (img) ctx.drawImage(img, 0, 0);
}

/** Con cuadrícula, los puntos caen en la intersección más cercana. */
export const snapTo = (p: Pt, on: boolean): Pt => (on ? [Math.round(p[0] / CELL) * CELL, Math.round(p[1] / CELL) * CELL] : p);

/** Letra n-ésima: A…Z, luego A′…Z′. */
export const letter = (n: number) => String.fromCharCode(65 + (n % 26)) + '′'.repeat(Math.floor(n / 26));

export function drawPoint(ctx: CanvasRenderingContext2D, [x, y]: Pt, name: string, color: string) {
  ctx.globalCompositeOperation = 'source-over';
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(x, y, 7, 0, 2 * Math.PI);
  ctx.fill();
  ctx.font = 'italic 34px "Crimson Pro", Georgia, serif';
  ctx.textBaseline = 'bottom';
  ctx.fillText(name, x + 10, y - 6);
}

/** La pizarra como PNG con su fondo oscuro (y la cuadrícula si está puesta), para descargar o copiar. */
export async function exportPng(c: HTMLCanvasElement, grid: boolean): Promise<Blob> {
  const out = document.createElement('canvas');
  out.width = c.width;
  out.height = c.height;
  const ctx = out.getContext('2d')!;
  ctx.fillStyle = '#0e0c12';
  ctx.fillRect(0, 0, out.width, out.height);
  if (grid) {
    ctx.strokeStyle = '#2a2532';
    ctx.lineWidth = 1;
    for (let x = 0; x <= out.width; x += CELL) ctx.strokeRect(x, -1, 0, out.height + 2);
    for (let y = 0; y <= out.height; y += CELL) ctx.strokeRect(-1, y, out.width + 2, 0);
  }
  ctx.drawImage(c, 0, 0);
  return new Promise((ok, bad) => out.toBlob((b) => (b ? ok(b) : bad(new Error('sin imagen'))), 'image/png'));
}
