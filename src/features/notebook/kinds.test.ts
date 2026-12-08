import { expect, it } from 'vitest';
import { matches, safeUrl, withFormula } from './kinds';

it('withFormula envuelve la selección o abre una fórmula vacía', () => {
  expect(withFormula('sea x^2 par', 4, 7)).toEqual({ text: 'sea $x^2$ par', cursor: 8 });
  expect(withFormula('ab', 1, 1)).toEqual({ text: 'a$$b', cursor: 2 });
});

it('safeUrl solo deja http(s)', () => {
  expect(safeUrl(' https://a.com/x.png ')).toBe('https://a.com/x.png');
  expect(safeUrl('javascript:alert(1)')).toBe('');
});

it('matches ignora mayúsculas y tildes', () => {
  const n = { id: '1', kind: 'theorem' as const, fields: { name: 'Teorema de Pitágoras' }, at: '' };
  expect(matches(n, 'pitagoras')).toBe(true);
  expect(matches(n, 'fermat')).toBe(false);
});
