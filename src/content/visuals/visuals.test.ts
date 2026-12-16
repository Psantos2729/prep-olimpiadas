import { describe, expect, it } from 'vitest';
import { BANK } from '@/content/bank';
import { getProblem } from '@/content/load';
import { ideas, visuals } from '.';

describe('figuras', () => {
  it.each(Object.keys(visuals))('%s existe y se calcula', (id) => {
    expect(getProblem(id) ?? BANK.find((p) => p.id === id), 'no hay problema con ese id').toBeTruthy();
    const v = visuals[id];
    if (v.kind === 'cases') for (let n = v.from; n <= v.to; n++) expect(v.row(n)).toHaveLength(v.columns.length);
    if (v.kind === 'geo') {
      const shown = JSON.stringify([v.draw(v.points), v.measures(v.points)]);
      expect(shown).not.toMatch(/null|NaN/); // JSON pone NaN e Infinity como null
    }
    if (v.kind === 'plot') {
      const p = Object.fromEntries(v.params.map((q) => [q.name, q.value]));
      const mid = (v.x[0] + v.x[1]) / 2;
      expect(v.fns.some((fn) => Number.isFinite(fn.f(mid, p)))).toBe(true);
      expect(JSON.stringify(v.measures?.(p) ?? [])).not.toMatch(/NaN|Infinity/);
    }
    if (v.kind === 'grid') expect(() => v.check?.(Array.from({ length: v.rows }, () => Array(v.cols).fill(1)))).not.toThrow();
  });

  it.each(Object.keys(ideas))('idea de %s: el problema existe y los cuadros se dibujan', (id) => {
    expect(getProblem(id)).toBeTruthy();
    for (const f of ideas[id].frames) {
      expect(f.shapes || f.cells).toBeTruthy();
      expect(JSON.stringify(f.shapes ?? [])).not.toMatch(/null/);
    }
  });

  it('las cuentas conocidas salen bien', () => {
    const row = (id: string, n: number) => (visuals[id].kind === 'cases' ? (visuals[id] as { row: (n: number) => unknown[] }).row(n) : []);
    expect(row('M08-E04', 2)[1]).toBe(3);
    expect(row('M08-E04', 6)[1]).toBe(41);
    expect(row('M07-E12', 4)[2]).toBe('sí, 23²');
    expect(row('M06-E08', 1)[2]).toBe('2 · 5');
  });
});
