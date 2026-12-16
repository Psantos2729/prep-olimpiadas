import { describe, expect, it } from 'vitest';
import { BANK, type BankProblem } from '@/content/bank';
import { mockTotal, pickMock } from './mock';

const p = (id: string, level: 1 | 2 | 3 | 4, topic: BankProblem['topic']) =>
  ({ id, level, topic, competition: 'X', year: 2020, number: 1, statement: '', hints: [], verified: true }) as BankProblem;

describe('simulacro', () => {
  it('sube de dificultad y no repite tema con el banco real', () => {
    for (let k = 0; k < 20; k++) {
      const ps = pickMock(BANK, 'internacional', () => false);
      expect(ps.map((x) => x.level)[2]).toBe(4);
      expect(new Set(ps.map((x) => x.topic)).size).toBe(3);
    }
  });
  it('prefiere los no resueltos y si no alcanza los repite', () => {
    const bank = [p('a', 1, 'numeros'), p('b', 2, 'numeros'), p('c', 2, 'algebra'), p('d', 3, 'algebra')];
    const ps = pickMock(bank, 'regional', (id) => id === 'c', () => 0);
    expect(ps.map((x) => x.id)).toEqual(['a', 'b', 'd']);
    expect(pickMock([p('a', 3, 'numeros')], 'regional', () => true)).toHaveLength(1);
  });
  it('suma puntos y cuenta resueltos', () => {
    expect(mockTotal([7, 5, 2])).toEqual({ points: 14, solved: 2 });
  });
});
