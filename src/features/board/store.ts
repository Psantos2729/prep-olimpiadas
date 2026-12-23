// Pizarras en IndexedDB como escenas de trazos ({h, shapes}), por id de problema o lección.
// Entran al respaldo JSON tal cual como `boards`. Las ventanas abiertas se avisan por BroadcastChannel.
import { parseScene, type Scene } from './scene';

export interface KV<V> {
  get(k: string): Promise<V | undefined>;
  set(k: string, v: V): Promise<void>;
  del(k: string): Promise<void>;
  keys(): Promise<string[]>;
}

const req = <T>(r: IDBRequest<T>) => new Promise<T>((ok, bad) => { r.onsuccess = () => ok(r.result); r.onerror = () => bad(r.error); });

function idb(): KV<Scene> {
  let db: Promise<IDBDatabase> | null = null;
  const open = () => (db ??= new Promise((ok, bad) => {
    const r = indexedDB.open('prep-olimpiadas', 2);
    r.onupgradeneeded = () => {
      // Versión 1 guardaba imágenes PNG en 'pizarras': Paolo pidió empezar de cero con trazos.
      if (r.result.objectStoreNames.contains('pizarras')) r.result.deleteObjectStore('pizarras');
      r.result.createObjectStore('trazos');
    };
    r.onsuccess = () => ok(r.result);
    r.onerror = () => bad(r.error);
  }));
  const store = async (mode: IDBTransactionMode) => (await open()).transaction('trazos', mode).objectStore('trazos');
  return {
    get: async (k) => req((await store('readonly')).get(k)),
    set: async (k, v) => void (await req((await store('readwrite')).put(v, k))),
    del: async (k) => void (await req((await store('readwrite')).delete(k))),
    keys: async () => (await req((await store('readonly')).getAllKeys())).map(String),
  };
}

let shared: KV<Scene> | null = null;
export const boardStore = () => (shared ??= idb());

/** Canal entre ventanas: avisa qué pizarra cambió. Uno solo por ventana: lo que manda no le llega a sí mismo. */
let channel: BroadcastChannel | null = null;
export const boardChannel = () => (channel ??= new BroadcastChannel('pizarras'));

/** Borra las pizarras de imagen que quedaron en localStorage (dos versiones atrás). */
export function dropOldLocal(store: Storage = localStorage) {
  const keys = Array.from({ length: store.length }, (_, i) => store.key(i)!).filter((k) => k.startsWith('pizarra:'));
  keys.forEach((k) => store.removeItem(k));
}

/** Todas las pizarras, para el respaldo. */
export async function exportBoards(kv: KV<Scene>): Promise<Record<string, Scene>> {
  const out: Record<string, Scene> = {};
  for (const k of await kv.keys()) {
    const v = await kv.get(k);
    if (v) out[k] = v;
  }
  return out;
}

/** Lee `boards` de un respaldo; ignora lo que no sea una escena (pizarras viejas en PNG o datos dañados). */
export function parseBoards(data: unknown): Record<string, Scene> {
  if (typeof data !== 'object' || data === null) return {};
  const boards = (data as { boards?: unknown }).boards;
  if (typeof boards !== 'object' || boards === null) return {};
  return Object.fromEntries(Object.entries(boards).flatMap(([k, v]) => {
    const s = parseScene(v);
    return s ? [[k, s]] : [];
  }));
}

/** Reemplaza las pizarras de este navegador por las del respaldo. Devuelve cuántas cargó. */
export async function restoreBoards(boards: Record<string, Scene>, kv: KV<Scene>): Promise<number> {
  for (const k of await kv.keys()) await kv.del(k);
  for (const [id, s] of Object.entries(boards)) await kv.set(id, s);
  return Object.keys(boards).length;
}

// Una vez por carga de la app: borrar restos viejos y pedir que el navegador no borre las pizarras solo.
let ready = false;
export function prepare() {
  if (ready) return;
  ready = true;
  dropOldLocal();
  void navigator.storage?.persist?.();
}

/** Guarda la escena y avisa a las otras ventanas; false si no se pudo (sin espacio o sin IndexedDB). */
export async function persist(id: string, scene: Scene): Promise<boolean> {
  try {
    await boardStore().set(id, scene);
    boardChannel().postMessage(id);
    return true;
  } catch {
    return false;
  }
}
