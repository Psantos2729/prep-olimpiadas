import { describe, expect, it } from 'vitest';
import { dropOldLocal, exportBoards, parseBoards, restoreBoards, type KV } from './store';
import type { Scene } from './scene';

function memKV<V>(): KV<V> & { m: Map<string, V> } {
  const m = new Map<string, V>();
  return { m, get: async (k) => m.get(k), set: async (k, v) => void m.set(k, v), del: async (k) => void m.delete(k), keys: async () => [...m.keys()] };
}
function memStorage(): Storage {
  const m = new Map<string, string>();
  return {
    get length() { return m.size; },
    key: (i) => [...m.keys()][i] ?? null,
    getItem: (k) => m.get(k) ?? null,
    setItem: (k, v) => void m.set(k, v),
    removeItem: (k) => void m.delete(k),
    clear: () => m.clear(),
  };
}
const scene: Scene = { h: 720, shapes: [{ t: 'pen', c: '#fff', w: 5, pts: [1, 2, 3, 4] }, { t: 'point', c: '#fff', p: [5, 5], name: 'A' }] };

describe('pizarras guardadas', () => {
  it('borra las viejas de localStorage y deja lo demás', () => {
    const s = memStorage();
    s.setItem('pizarra:M00-E01', 'data:image/png;a');
    s.setItem('prep-olimpiadas', '{}');
    dropOldLocal(s);
    expect(s.getItem('pizarra:M00-E01')).toBeNull();
    expect(s.getItem('prep-olimpiadas')).toBe('{}');
  });
  it('del respaldo solo toma escenas válidas, no las PNG viejas', () => {
    const bad = { h: 720, shapes: [{ t: 'pen', c: '#fff', w: 5, pts: [1] }] };
    expect(parseBoards({ boards: { a: scene, b: 'data:image/png;1', c: bad, d: { h: 100, shapes: [] } } })).toEqual({ a: scene });
    expect(parseBoards({ version: 4 })).toEqual({});
    expect(parseBoards(null)).toEqual({});
  });
  it('exporta y reemplaza con las del respaldo', async () => {
    const kv = memKV<Scene>();
    await kv.set('vieja', scene);
    expect(await exportBoards(kv)).toEqual({ vieja: scene });
    expect(await restoreBoards({ nueva: scene }, kv)).toBe(1);
    expect([...kv.m.keys()]).toEqual(['nueva']);
  });
});
