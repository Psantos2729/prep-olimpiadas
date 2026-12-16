import { describe, expect, it } from 'vitest';
import type { Note } from '@/state/progress';
import { bias, biasFor, finalScore, pickChecks } from './grading';

const note = (mistakeType: string): Note => ({ id: mistakeType + Math.random(), kind: 'problem', fields: { mistakeType }, at: '' });
const cal = (problemId: string, guess: number, score: number) => ({ problemId, guess, score, at: '' });

describe('calificación personal', () => {
  it('elige tus errores más repetidos y completa con los comunes', () => {
    expect(pickChecks([note('Error de cuenta'), note('Error de cuenta'), note('Me faltó un caso'), note('Otro')]))
      .toEqual(['Error de cuenta', 'Me faltó un caso', 'Hueco en la demostración']);
    expect(pickChecks([])).toEqual(['Hueco en la demostración', 'Me faltó un caso', 'Leí mal el enunciado']);
  });

  it('suma completo, mitad hacia abajo y resta errores sin bajar de 0', () => {
    const rubric = [{ criterion: 'a', points: 3 }, { criterion: 'b', points: 4 }];
    expect(finalScore(rubric, [2, 1], 0)).toBe(5);
    expect(finalScore(rubric, [1, 0], 2)).toBe(0);
  });

  it('mide el sesgo con 3 notas o más, por módulo si hay', () => {
    expect(bias([cal('M01-E01', 6, 4), cal('M01-E02', 5, 4)])).toBeNull();
    const all = [cal('M01-E01', 6, 4), cal('M01-E02', 5, 4), cal('M01-E03', 7, 7), cal('M02-E01', 3, 3)];
    expect(biasFor(all, 'M01')).toBe(1);
    expect(biasFor(all, 'M02')).toBe(0.75);
  });
});
