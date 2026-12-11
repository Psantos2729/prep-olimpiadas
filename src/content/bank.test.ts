import katex from 'katex';
import { describe, expect, it } from 'vitest';
import { BANK, COMPETITIONS, filterBank, TOPICS } from './bank';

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
  it('filtra por tema, nivel y pendientes', () => {
    const geo = filterBank(BANK, { topic: 'geometria' }, () => false);
    expect(geo.length).toBeGreaterThan(0);
    expect(geo.every((p) => p.topic === 'geometria')).toBe(true);
    expect(filterBank(BANK, { pending: true }, () => true)).toEqual([]);
    expect(filterBank(BANK, { level: 4 }, () => false).every((p) => p.level === 4)).toBe(true);
  });
});
