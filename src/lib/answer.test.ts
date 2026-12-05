import { describe, expect, it } from 'vitest';
import { answerHash, canonical } from './answer';

describe('canonical', () => {
  it.each([
    ['720', '720'], ['2^10', '1024'], ['3*(4+1)', '15'], ['-7/2', '-7/2'], ['14/4', '7/2'],
    ['0.5', '1/2'], ['2^3^2', '512'], [' 6 / -3 ', '-2'], ['2·3', '6'],
  ])('%s → %s', (input, out) => expect(canonical(input)).toBe(out));

  it.each(['', 'abc', '1/0', '(2+3', '2^-1', '2^(1/2)'])('rechaza %j', (bad) => {
    expect(() => canonical(bad)).toThrow();
  });
});

describe('answerHash', () => {
  it('la misma respuesta escrita distinto da el mismo hash', async () => {
    expect(await answerHash('M00-E01', '2^10')).toBe(await answerHash('M00-E01', '1024'));
    expect(await answerHash('M00-E01', '1024')).not.toBe(await answerHash('M00-E02', '1024'));
  });
});
