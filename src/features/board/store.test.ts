import { describe, expect, it } from 'vitest';
import { allBoards, boardKey, parseBoards, restoreBoards } from './store';

function memory(): Storage {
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

describe('pizarras en el respaldo', () => {
  it('junta solo las claves de pizarra', () => {
    const s = memory();
    s.setItem(boardKey('M00-E01'), 'data:image/png;a');
    s.setItem('otra-cosa', 'x');
    expect(allBoards(s)).toEqual({ 'M00-E01': 'data:image/png;a' });
  });
  it('ignora lo que no es PNG y respaldos sin pizarras', () => {
    expect(parseBoards({ boards: { a: 'data:image/png;1', b: 3, c: 'javascript:x' } })).toEqual({ a: 'data:image/png;1' });
    expect(parseBoards({ version: 4 })).toEqual({});
    expect(parseBoards(null)).toEqual({});
  });
  it('reemplaza las pizarras viejas por las del respaldo', () => {
    const s = memory();
    s.setItem(boardKey('vieja'), 'data:image/png;v');
    expect(restoreBoards({ nueva: 'data:image/png;n' }, s)).toBe(1);
    expect(allBoards(s)).toEqual({ nueva: 'data:image/png;n' });
  });
});
