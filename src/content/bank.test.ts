import katex from 'katex';
import { describe, expect, it } from 'vitest';
import { BANK, COMPETITIONS, filterBank, SOLUTION_IDS, TOPICS } from './bank';

const checkMath = (text: string) => {
  for (const [, tex] of text.matchAll(/\$\$([\s\S]+?)\$\$/g)) katex.renderToString(tex, { throwOnError: true });
  const inline = text.replace(/\$\$[\s\S]+?\$\$/g, '');
  for (const [, , tex] of inline.matchAll(/(^|[^\\])\$([^$\n]+?)\$/g)) katex.renderToString(tex, { throwOnError: true });
};

describe('banco de olimpiadas', () => {
  it('ids únicos', () => expect(new Set(BANK.map((p) => p.id)).size).toBe(BANK.length));
  it.each(BANK.map((p) => [p.id, p]))('%s es válido', (_, p) => {
    expect(p.id).toBe(`${p.competition}-${p.year}-P${p.number}`);
    expect(COMPETITIONS[p.competition], 'competencia conocida').toBeTruthy();
    expect(TOPICS[p.topic], 'tema conocido').toBeTruthy();
    expect([1, 2, 3, 4]).toContain(p.level);
    expect(p.hints.length, 'idea pequeña e idea más grande').toBe(2);
    for (const t of [p.statement, ...p.hints]) checkMath(t);
  });
  it('cada solución es de un problema del banco y tiene pasos y «Qué aprender»', () => {
    const ids = new Set(BANK.map((p) => p.id));
    for (const id of SOLUTION_IDS) expect(ids.has(id), id).toBe(true);
    for (const p of BANK.filter((b) => b.solution)) {
      expect(p.solution, p.id).toMatch(/\*\*Paso 1, /);
      expect(p.solution, p.id).toMatch(/> \*\*Qué aprender:\*\*/);
      checkMath(p.solution!);
    }
  });
  it('filtra por tema, nivel y pendientes', () => {
    const geo = filterBank(BANK, { topic: 'geometria' }, () => false);
    expect(geo.length).toBeGreaterThan(0);
    expect(geo.every((p) => p.topic === 'geometria')).toBe(true);
    expect(filterBank(BANK, { pending: true }, () => true)).toEqual([]);
    expect(filterBank(BANK, { level: 4 }, () => false).every((p) => p.level === 4)).toBe(true);
  });
});
