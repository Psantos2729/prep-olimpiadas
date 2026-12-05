import katex from 'katex';
import { describe, expect, it } from 'vitest';
import { LESSONS, MODULES, PROBLEMS } from './load';

/** Todas las fórmulas $...$ de un texto deben compilar en KaTeX. */
function checkMath(text: string) {
  for (const [, tex] of text.matchAll(/\$\$([\s\S]+?)\$\$/g)) katex.renderToString(tex, { throwOnError: true });
  const inline = text.replace(/\$\$[\s\S]+?\$\$/g, '');
  for (const [, , tex] of inline.matchAll(/(^|[^\\])\$([^$\n]+?)\$/g)) katex.renderToString(tex, { throwOnError: true });
}

describe('módulos', () => {
  it('ids únicos y requisitos que existen y van antes', () => {
    const ids = MODULES.map((m) => m.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const m of MODULES)
      for (const p of m.prerequisites) {
        expect(ids.indexOf(p), `${m.id} → ${p}`).toBeGreaterThanOrEqual(0);
        expect(ids.indexOf(p), `${m.id} → ${p}`).toBeLessThan(ids.indexOf(m.id));
      }
  });
});

describe('lecciones', () => {
  it.each(LESSONS.map((l) => [l.id, l]))('%s: sus fórmulas compilan', (_, l) => checkMath(l.body));
});

describe('problemas', () => {
  it.each(PROBLEMS.map((p) => [p.id, p]))('%s es válido', (_, p) => {
    expect(MODULES.some((m) => p.id.startsWith(`${m.id}-`)), 'el id empieza con su módulo').toBe(true);
    expect(p.title && p.source && p.statement && p.solution).toBeTruthy();
    for (const t of [p.statement, p.solution, ...p.hints]) checkMath(t);
    if (p.kind === 'numeric') expect(p.answerHash).toMatch(/^[0-9a-f]{64}$/);
    if (p.kind === 'choice') {
      expect(p.answer).toBeGreaterThanOrEqual(0);
      expect(p.answer).toBeLessThan(p.options.length);
      p.options.forEach(checkMath);
    }
    if (p.kind === 'proof') {
      expect(p.rubric.reduce((a, r) => a + r.points, 0), 'la rúbrica suma 7').toBe(7);
      p.rubric.forEach((r) => checkMath(r.criterion));
    }
  });
});
