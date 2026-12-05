import { describe, expect, it } from 'vitest';
import type { LessonDef, ProblemDef } from '@/content/types';
import { pathSteps } from './path';

const L = [{ id: 'M00-01' }, { id: 'M00-02' }] as LessonDef[];
const P = [{ id: 'M00-E01', challenge: true }, { id: 'M00-E02' }] as ProblemDef[];
const states = (s: ReturnType<typeof pathSteps>) => s.map((x) => x.state);
const solved = { solved: true, hintsUsed: 0, attempts: 1, at: 'x' };

describe('pathSteps', () => {
  it('marca como siguiente el primer paso sin hacer, saltando los retos', () => {
    expect(states(pathSteps('open', L, P, ['M00-01', 'M00-02'], {}))).toEqual(['done', 'done', 'open', 'next', 'open']);
    expect(states(pathSteps('open', L, P, [], {}))).toEqual(['next', 'open', 'open', 'open', 'open']);
  });
  it('en un módulo cerrado solo se pueden leer las lecciones', () => {
    expect(states(pathSteps('locked', L, P, ['M00-01'], {}))).toEqual(['done', 'next', 'locked', 'locked', 'locked']);
  });
  it('dominado: el examen queda hecho y no hay siguiente', () => {
    const s = pathSteps('mastered', L, P, ['M00-01', 'M00-02'], { 'M00-E02': solved });
    expect(states(s)).toEqual(['done', 'done', 'open', 'done', 'done']);
  });
});
