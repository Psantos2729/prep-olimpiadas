import { describe, expect, it } from 'vitest';
import { letter, snapTo } from './draw';

describe('puntos de la pizarra', () => {
  it('se pegan a la cuadrícula solo si está puesta', () => {
    expect(snapTo([74, 126], true)).toEqual([50, 150]);
    expect(snapTo([74, 126], false)).toEqual([74, 126]);
  });
  it('nombra A…Z y luego con prima', () => {
    expect([letter(0), letter(25), letter(26), letter(53)]).toEqual(['A', 'Z', 'A′', 'B′′']);
  });
});
