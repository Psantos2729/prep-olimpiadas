import katex from 'katex';
import { describe, expect, it } from 'vitest';
import { canonical } from '@/lib/answer';
import { GUIDED } from './guided';

const checkMath = (text: string) => {
  for (const [, tex] of text.matchAll(/\$\$([\s\S]+?)\$\$/g)) katex.renderToString(tex, { throwOnError: true });
  const inline = text.replace(/\$\$[\s\S]+?\$\$/g, '');
  for (const [, , tex] of inline.matchAll(/(^|[^\\])\$([^$\n]+?)\$/g)) katex.renderToString(tex, { throwOnError: true });
};

describe('resoluciones guiadas', () => {
  it('hay una docena con ids únicos', () => {
    expect(GUIDED.length).toBeGreaterThanOrEqual(12);
    expect(new Set(GUIDED.map((g) => g.id)).size).toBe(GUIDED.length);
  });
  it.each(GUIDED.map((g) => [g.id, g]))('%s es válida', (_, g) => {
    expect(g.id).toMatch(/^G\d\d$/);
    expect(g.steps.length).toBeGreaterThanOrEqual(4);
    expect(g.steps.length).toBeLessThanOrEqual(6);
    expect(g.lesson).toMatch(/^> \*\*Qué aprender:\*\*/);
    for (const s of g.steps) {
      if (s.options) expect(s.options[Number(s.answer)], s.q).toBeTruthy();
      else expect(() => canonical(String(s.answer)), s.q).not.toThrow();
      expect(s.hint && s.why, s.q).toBeTruthy();
      for (const t of [s.q, s.hint, s.why, ...(s.options ?? [])]) checkMath(t);
    }
    for (const t of [g.statement, g.lesson]) checkMath(t);
  });
});
