import katex from 'katex';
import { describe, expect, it } from 'vitest';
import { LESSONS, MODULES, PROBLEMS } from './load';
import { ZONES } from './zones';
import { splitLesson } from '@/lib/examples';
import { isRight } from '@/features/lesson/Quiz';


/** Todas las fórmulas $...$ de un texto deben compilar en KaTeX. */
function checkMath(text: string) {
  for (const [, tex] of text.matchAll(/\$\$([\s\S]+?)\$\$/g)) katex.renderToString(tex, { throwOnError: true });
  const inline = text.replace(/\$\$[\s\S]+?\$\$/g, '');
  for (const [, , tex] of inline.matchAll(/(^|[^\\])\$([^$\n]+?)\$/g)) katex.renderToString(tex, { throwOnError: true });
}

describe('módulos', () => {
  it('progresión lineal: los de El Inicio están abiertos, el siguiente pide todos ellos y luego cada uno pide el anterior', () => {
    const base = MODULES.filter((m) => m.zone === 1).map((m) => m.id);
    MODULES.forEach((m, i) => {
      const want = m.zone === 1 ? [] : i === base.length ? base : [MODULES[i - 1].id];
      expect(m.prerequisites, m.id).toEqual(want);
      expect(m.zone, m.id).toBeGreaterThanOrEqual(i ? MODULES[i - 1].zone : 1);
      expect(m.zone, m.id).toBeLessThanOrEqual(i ? MODULES[i - 1].zone + 1 : 1);
    });
    expect(MODULES.at(-1)?.zone).toBe(ZONES.length);
  });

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
  // Pedido de Paolo: muchos ejemplos trabajados por lección.
  it.each(LESSONS.map((l) => [l.id, l]))('%s trae al menos 4 ejemplos', (_, l) =>
    expect(splitLesson(l.body).examples.length).toBeGreaterThanOrEqual(4));

  it.each(LESSONS.map((l) => [l.id, l]))('%s: cierre de 4 a 6 preguntas válidas', (_, l) => {
    const quiz = l.quiz ?? [];
    expect(quiz.length).toBeGreaterThanOrEqual(4);
    expect(quiz.length).toBeLessThanOrEqual(6);
    const { before, after } = splitLesson(l.body);
    const sections = [...before, ...after].map((s) => s.title);
    for (const q of quiz) {
      expect(sections, `"${q.section}" debe ser una sección de la lección`).toContain(q.section);
      for (const t of [q.q, q.why, ...(q.options ?? [])]) checkMath(t);
      if (q.options) {
        expect(q.options.length).toBeGreaterThanOrEqual(2);
        expect(Number.isInteger(q.answer) && +q.answer >= 0 && +q.answer < q.options.length, q.q).toBe(true);
      } else expect(isRight(q, String(q.answer)), q.q).toBe(true); // la respuesta numérica se entiende
    }
  });
});

describe('problemas', () => {
  it.each(PROBLEMS.map((p) => [p.id, p]))('%s es válido', (_, p) => {
    expect(MODULES.some((m) => p.id.startsWith(`${m.id}-`)), 'el id empieza con su módulo').toBe(true);
    expect(p.title && p.source && p.statement && p.solution).toBeTruthy();
    expect(p.hints.length, 'dos pistas: idea pequeña e idea más grande (el nivel 3 es la solución)').toBe(2);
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
