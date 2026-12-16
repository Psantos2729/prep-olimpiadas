// Pizarras en IndexedDB (cientos de MB, no los ~5 MB de localStorage), como PNG (Blob) por id de problema o lección.
// Entran al respaldo JSON como `boards` (data URL). Las ventanas abiertas se avisan por BroadcastChannel.

export interface KV<V> {
  get(k: string): Promise<V | undefined>;
  set(k: string, v: V): Promise<void>;
  del(k: string): Promise<void>;
  keys(): Promise<string[]>;
}

const req = <T>(r: IDBRequest<T>) => new Promise<T>((ok, bad) => { r.onsuccess = () => ok(r.result); r.onerror = () => bad(r.error); });

function idb(): KV<Blob> {
  let db: Promise<IDBDatabase> | null = null;
  const open = () => (db ??= new Promise((ok, bad) => {
    const r = indexedDB.open('prep-olimpiadas', 1);
    r.onupgradeneeded = () => r.result.createObjectStore('pizarras');
    r.onsuccess = () => ok(r.result);
    r.onerror = () => bad(r.error);
  }));
  const store = async (mode: IDBTransactionMode) => (await open()).transaction('pizarras', mode).objectStore('pizarras');
  return {
    get: async (k) => req((await store('readonly')).get(k)),
    set: async (k, v) => void (await req((await store('readwrite')).put(v, k))),
    del: async (k) => void (await req((await store('readwrite')).delete(k))),
    keys: async () => (await req((await store('readonly')).getAllKeys())).map(String),
  };
}

let shared: KV<Blob> | null = null;
export const boardStore = () => (shared ??= idb());

/** Canal entre ventanas: avisa qué pizarra cambió. Uno solo por ventana: lo que manda no le llega a sí mismo. */
let channel: BroadcastChannel | null = null;
export const boardChannel = () => (channel ??= new BroadcastChannel('pizarras'));

export const blobToDataUrl = (b: Blob) => new Promise<string>((ok, bad) => {
  const r = new FileReader();
  r.onload = () => ok(r.result as string);
  r.onerror = () => bad(r.error);
  r.readAsDataURL(b);
});
export const dataUrlToBlob = async (url: string) => (await fetch(url)).blob();

/** Mueve las pizarras que quedaron en localStorage (versión anterior) a IndexedDB. Una sola vez. */
export async function migrateLocal<V>(kv: KV<V>, decode: (s: string) => Promise<V>, store: Storage = localStorage): Promise<void> {
  const keys = Array.from({ length: store.length }, (_, i) => store.key(i)!).filter((k) => k.startsWith('pizarra:'));
  for (const k of keys) {
    await kv.set(k.slice(8), await decode(store.getItem(k)!));
    store.removeItem(k);
  }
}

/** Todas las pizarras como data URL, para el respaldo. */
export async function exportBoards<V>(kv: KV<V>, encode: (v: V) => Promise<string>): Promise<Record<string, string>> {
  const out: Record<string, string> = {};
  for (const k of await kv.keys()) {
    const v = await kv.get(k);
    if (v !== undefined) out[k] = await encode(v);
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

/** Reemplaza las pizarras de este navegador por las del respaldo. Devuelve cuántas cargó. */
export async function restoreBoards<V>(boards: Record<string, string>, kv: KV<V>, decode: (s: string) => Promise<V>): Promise<number> {
  for (const k of await kv.keys()) await kv.del(k);
  for (const [id, png] of Object.entries(boards)) await kv.set(id, await decode(png));
  return Object.keys(boards).length;
}
