import { describe, expect, it } from 'vitest';
import { letter, snapTo } from './draw';
import { boardForPath } from './target';

describe('puntos de la pizarra', () => {
  it('se pegan a la cuadrícula solo si está puesta', () => {
    expect(snapTo([74, 126], true)).toEqual([50, 150]);
    expect(snapTo([74, 126], false)).toEqual([74, 126]);
  });
  it('nombra A…Z y luego con prima', () => {
    expect([letter(0), letter(25), letter(26), letter(53)]).toEqual(['A', 'Z', 'A′', 'B′′']);
  });
});
describe('pizarra de cada página', () => {
  it('liga la pizarra a lo que estás viendo', () => {
    expect(boardForPath('/leccion/M00-L01')).toBe('M00-L01');
    expect(boardForPath('/guiadas/G03')).toBe('G03');
    expect(boardForPath('/examen/M11')).toBe('examen:M11');
    expect(boardForPath('/')).toBe('libre');
    expect(boardForPath('/banco')).toBe('libre');
  });
});
