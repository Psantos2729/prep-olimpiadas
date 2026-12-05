import { describe, expect, it } from 'vitest';
import { splitLesson } from './examples';

describe('splitLesson', () => {
  it('junta los ejemplos y deja el resto en orden', () => {
    const r = splitLesson('Hola\n\n## Idea\nA\n## Ejemplo 1: x\nB\n## Nota\nC\n## Ejemplo 2: y\nD');
    expect(r.intro).toBe('Hola');
    expect(r.before.map((s) => s.title)).toEqual(['Idea']);
    expect(r.examples).toEqual([{ title: 'Ejemplo 1: x', body: 'B' }, { title: 'Ejemplo 2: y', body: 'D' }]);
    expect(r.after).toEqual([{ title: 'Nota', body: 'C' }]);
  });
  it('sin ejemplos todo va en before', () => {
    const r = splitLesson('## A\n1');
    expect(r.examples).toEqual([]);
    expect(r.before).toEqual([{ title: 'A', body: '1' }]);
  });
});
