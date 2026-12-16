import { describe, expect, it } from 'vitest';
import { exportBoards, migrateLocal, parseBoards, restoreBoards, type KV } from './store';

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
const same = async (s: string) => s;

describe('pizarras guardadas', () => {
  it('mueve las de localStorage a la base y deja lo demás', async () => {
    const s = memStorage(), kv = memKV<string>();
    s.setItem('pizarra:M00-E01', 'data:image/png;a');
    s.setItem('prep-olimpiadas', '{}');
    await migrateLocal(kv, same, s);
    expect(kv.m.get('M00-E01')).toBe('data:image/png;a');
    expect(s.getItem('pizarra:M00-E01')).toBeNull();
    expect(s.getItem('prep-olimpiadas')).toBe('{}');
  });
  it('ignora lo que no es PNG y respaldos sin pizarras', () => {
    expect(parseBoards({ boards: { a: 'data:image/png;1', b: 3, c: 'javascript:x' } })).toEqual({ a: 'data:image/png;1' });
    expect(parseBoards({ version: 4 })).toEqual({});
    expect(parseBoards(null)).toEqual({});
  });
  it('exporta y reemplaza con las del respaldo', async () => {
    const kv = memKV<string>();
    await kv.set('vieja', 'data:image/png;v');
    expect(await exportBoards(kv, same)).toEqual({ vieja: 'data:image/png;v' });
    expect(await restoreBoards({ nueva: 'data:image/png;n' }, kv, same)).toBe(1);
    expect([...kv.m.keys()]).toEqual(['nueva']);
  });
});
