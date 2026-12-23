import { describe, expect, it } from 'vitest';
import { forgiveHint, rawProofScore, stepHint } from './forgive';
import { moduleStatus } from './mastery';
import { EMPTY, type Attempt, type ProgressData } from './progress';
import type { ModuleDef } from '@/content/types';

const attempt = (x: Partial<Attempt> = {}): Attempt => ({
  kind: 'exam', moduleId: 'M00', at: '2026-12-20', percent: 79, passed: false, answers: {},
  scores: { a: 5, b: 6 }, hints: { a: 1 }, ...x,
});
const state = (x: Partial<ProgressData> = {}): ProgressData =>
  ({ ...EMPTY, history: [attempt()], exams: { M00: { best: 79, lastFailAt: '2026-12-20' } }, ...x });
const mod = { id: 'M00', prerequisites: [] as string[] } as ModuleDef;

it('stepHint sube y baja de uno en uno, entre 0 y 3', () => {
  const run = { startedAt: '', problemIds: ['a'], answers: { a: '7' } };
  expect(stepHint(stepHint(run, 'a', 1), 'a', -1)).toEqual({ ...run, hints: { a: 0 } });
  expect(stepHint(run, 'a', -1).hints).toEqual({ a: 0 });
  expect(stepHint({ ...run, hints: { a: 3 } }, 'a', 1).hints).toEqual({ a: 3 });
});

it('rawProofScore usa la calibración de ese intento, no una posterior ni una que no cuadra', () => {
  const c = (score: number, at: string) => ({ problemId: 'a', guess: 7, score, at });
  expect(rawProofScore(attempt(), 'a', [c(3, '2026-12-01'), c(6, '2026-12-19'), c(7, '2026-12-22')])).toBe(6);
  expect(rawProofScore(attempt(), 'a', [c(3, '2026-12-19')])).toBeUndefined();
  expect(rawProofScore(attempt({ scores: { a: 0 }, hints: { a: 3 } }), 'a', [c(6, '2026-12-19')])).toBeUndefined();
});

describe('forgiveHint', () => {
  it('recupera los puntos y aprueba el examen si alcanza', () => {
    const s = state();
    const next = { ...s, ...forgiveHint(s, '2026-12-20', 'a', 7, 80) };
    expect(next.history[0]).toMatchObject({ scores: { a: 7, b: 6 }, percent: 93, passed: true, hints: { a: 0 } });
    expect(next.exams.M00).toEqual({ best: 93, passedAt: '2026-12-20' });
    expect(moduleStatus(mod, next.exams)).toBe('mastered');
    expect(forgiveHint(next, '2026-12-20', 'a', 7, 80)).toEqual({}); // ya no queda nada que anular
  });

  it('si no alcanza, sube la nota pero sigue sin aprobar', () => {
    const next = forgiveHint(state(), '2026-12-20', 'a', 7, 95);
    expect(next.exams?.M00).toEqual({ best: 93, lastFailAt: '2026-12-20' });
  });

  it('anula solo la última ayuda y nunca baja la nota', () => {
    const s = state({ history: [attempt({ scores: { a: 3, b: 6 }, hints: { a: 2 } })] });
    expect(forgiveHint(s, '2026-12-20', 'a', 7, 95).history?.[0]).toMatchObject({ scores: { a: 5 }, hints: { a: 1 } });
    expect(forgiveHint(s, '2026-12-20', 'a', 0, 95).history?.[0].scores.a).toBe(3);
  });

  it('un repaso recuperado cierra el módulo reabierto sin mover la fecha de dominio', () => {
    const s = state({ history: [attempt({ kind: 'review' })], exams: { M00: { best: 90, passedAt: '2026-12-01', reopened: true } } });
    expect(forgiveHint(s, '2026-12-20', 'a', 7, 80).exams?.M00).toEqual({ best: 90, passedAt: '2026-12-01' });
  });

  it('no cierra un módulo reabierto por un repaso posterior', () => {
    const M00 = { best: 90, passedAt: '2026-12-21', reopened: true };
    const s = state({ history: [attempt(), attempt({ kind: 'review', at: '2026-12-24' })], exams: { M00 } });
    expect(forgiveHint(s, '2026-12-20', 'a', 7, 80).exams?.M00).toMatchObject({ passedAt: '2026-12-21', reopened: true });
  });
});
