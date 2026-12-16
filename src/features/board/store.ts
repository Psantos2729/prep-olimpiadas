// Dibujos de la pizarra: viven en localStorage aparte del avance (son PNG) y entran al respaldo como `boards`.
const PREFIX = 'pizarra:';
export const boardKey = (id: string) => PREFIX + id;

/** Todas las pizarras guardadas, por id de problema. */
export function allBoards(store: Storage = localStorage): Record<string, string> {
  const out: Record<string, string> = {};
  for (let i = 0; i < store.length; i++) {
    const k = store.key(i);
    if (k?.startsWith(PREFIX)) out[k.slice(PREFIX.length)] = store.getItem(k)!;
  }
  return out;
}

/** Lee `boards` de un respaldo; ignora lo que no sea una imagen PNG (respaldo viejo o dañado). */
export function parseBoards(data: unknown): Record<string, string> {
  if (typeof data !== 'object' || data === null) return {};
  const boards = (data as { boards?: unknown }).boards;
  if (typeof boards !== 'object' || boards === null) return {};
  return Object.fromEntries(Object.entries(boards).filter(([, v]) => typeof v === 'string' && v.startsWith('data:image/png')));
}

/** Reemplaza las pizarras de este dispositivo por las del respaldo. Devuelve cuántas cargó. */
export function restoreBoards(boards: Record<string, string>, store: Storage = localStorage): number {
  Object.keys(allBoards(store)).forEach((id) => store.removeItem(boardKey(id)));
  let n = 0;
  for (const [id, png] of Object.entries(boards)) {
    try {
      store.setItem(boardKey(id), png);
      n++;
    } catch {
      break; // sin espacio: se queda con las que cupieron
    }
  }
  return n;
}
