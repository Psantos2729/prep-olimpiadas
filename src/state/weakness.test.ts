import { describe, expect, it } from 'vitest';
import { getModule } from '@/content/load';
import { weaknesses } from './weakness';

const r = (solved: boolean, hintsUsed = 0, attempts = 1) => ({ solved, hintsUsed, attempts, at: '' });

describe('mapa de debilidades', () => {
  const mods = ['M06', 'M08'].map((id) => getModule(id)!);

  it('ordena por lo más flojo y explica por qué', () => {
    const w = weaknesses(mods, {
      problems: { 'M06-E01': r(true), 'M06-E02': r(true), 'M08-E01': r(false, 2), 'M08-E02': r(true, 1, 3) },
      exams: {}, calibration: [],
    });
    expect(w.map((x) => x.module.id)).toEqual(['M08', 'M06']);
    expect(w[0].reasons).toEqual(['1 sin resolver', '3 pistas']);
    expect(w[0].picks[0].id).toBe('M08-E01'); // el fallado va primero
    expect(w[0].picks).toHaveLength(3);
  });

  it('ignora módulos que no tocaste y cuenta el examen', () => {
    const w = weaknesses(mods, { problems: {}, exams: { M06: { best: 50 } }, calibration: [] });
    expect(w.map((x) => [x.module.id, x.score])).toEqual([['M06', 2]]);
  });
});
