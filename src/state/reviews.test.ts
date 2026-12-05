import { describe, expect, it } from 'vitest';
import type { ProblemDef } from '@/content/types';
import type { Attempt } from './progress';
import { pickReview, reviewState } from './reviews';

const DAY = 86_400_000;
const t0 = '2026-12-01T00:00:00.000Z';
const at = (days: number) => new Date(Date.parse(t0) + days * DAY).toISOString();
const review = (days: number, passed = true): Attempt =>
  ({ kind: 'review', moduleId: 'M00', at: at(days), percent: passed ? 100 : 0, passed, answers: {}, scores: {} });

describe('reviewState', () => {
  const exam = { best: 90, passedAt: t0 };
  it('pide el primer repaso a los 3 días', () => {
    expect(reviewState('M00', exam, [], Date.parse(at(2)))).toMatchObject({ stage: 0, due: false });
    expect(reviewState('M00', exam, [], Date.parse(at(3)))).toMatchObject({ stage: 0, due: true });
  });
  it('cuenta desde el último repaso aprobado y consolida tras 4', () => {
    expect(reviewState('M00', exam, [review(3)], Date.parse(at(9)))).toMatchObject({ stage: 1, due: false });
    expect(reviewState('M00', exam, [review(3)], Date.parse(at(10)))).toMatchObject({ stage: 1, due: true });
    expect(reviewState('M00', exam, [review(3), review(10), review(31), review(91)])).toEqual({ stage: 4, due: false });
  });
  it('no cuenta repasos fallidos ni de antes de volver a dominar; reabierto no tiene repaso', () => {
    expect(reviewState('M00', exam, [review(3, false)], Date.parse(at(4)))?.stage).toBe(0);
    expect(reviewState('M00', { best: 90, passedAt: at(20) }, [review(3)])?.stage).toBe(0);
    expect(reviewState('M00', { ...exam, reopened: true }, [])).toBeNull();
    expect(reviewState('M00', { best: 40 }, [])).toBeNull();
  });
});

it('pickReview: 3 de respuesta y 1 demostración', () => {
  const ps = [1, 2, 3, 4, 5].map((n) => ({ id: `n${n}`, kind: 'numeric' })).concat([{ id: 'd1', kind: 'proof' }]) as ProblemDef[];
  const ids = pickReview(ps);
  expect(ids).toHaveLength(4);
  expect(ids.at(-1)).toBe('d1');
});
