import { describe, expect, it } from 'vitest';
import { compile, factor, short } from './expr';

const at = (src: string, n: number) => compile(src)(BigInt(n));

describe('expresiones en n', () => {
  it('respeta prioridades y multiplicación implícita', () => {
    expect(at('2^n + 1', 5)).toBe(33n);
    expect(at('n(n+1)/2', 10)).toBe(55n);
    expect(at('3n^2 - n', 4)).toBe(44n);
    expect(at('2^3^2', 0)).toBe(512n);
    expect(at('-n^2', 3)).toBe(-9n);
    expect(at('n! % 7', 10)).toBe(0n);
    expect(at('(0-5) % 3', 0)).toBe(1n);
  });
  it('no pierde cifras', () => {
    expect(at('2^100', 0)).toBe(1267650600228229401496703205376n);
    expect(at('n!', 25)).toBe(15511210043330985984000000n);
  });
  it('explica los errores', () => {
    expect(() => compile('2^(n')).toThrow('Falta cerrar');
    expect(() => compile('n + x')).toThrow('No entiendo «x»');
    expect(() => compile('')).toThrow('Escribe');
    expect(() => at('n/2', 3)).toThrow('no es entero');
    expect(() => compile('n)')).toThrow('Sobra un paréntesis');
  });
});

describe('factorizar y recortar', () => {
  it('factoriza', () => {
    expect(factor(360n)).toBe('2^3 · 3^2 · 5');
    expect(factor(97n)).toBe('97');
    expect(factor(-12n)).toBe('−2^2 · 3');
    expect(factor(1n)).toBe('1');
    expect(factor(10n ** 13n)).toBeNull();
  });
  it('recorta números largos', () => {
    expect(short(123n)).toBe('123');
    expect(short(2n ** 100n)).toBe('12676506…5376 (31 cifras)');
  });
});
