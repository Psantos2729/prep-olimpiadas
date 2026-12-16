import { describe, expect, it } from 'vitest';
import { angle, circum, cut, excenterA, incenter, ortho, secondCut, type P } from './geo';

const A: P = [0, 0], B: P = [4, 0], C: [number, number] = [0, 3];

describe('geometría', () => {
  it('centros de un triángulo rectángulo 3-4-5', () => {
    expect(circum(A, B, C)).toEqual({ c: [2, 1.5], r: 2.5 });
    expect(ortho(A, B, C)).toEqual([0, 0]); // el vértice del ángulo recto
    expect(incenter(A, B, C)).toEqual([1, 1]);
    expect(angle(B, A, C)).toBeCloseTo(90);
  });

  it('excentro opuesto a A equidista de las rectas', () => {
    const [x, y] = excenterA(A, B, C);
    expect(Math.abs(y)).toBeCloseTo(Math.abs(x)); // de los ejes, que son AB y AC
  });

  it('cortes de circunferencias y segundo corte de una recta', () => {
    const pts = cut({ c: [0, 0], r: 5 }, { c: [8, 0], r: 5 });
    expect(pts.map(([x, y]) => [x, Math.abs(y)])).toEqual([[4, 3], [4, 3]]);
    const q = secondCut({ c: [0, 0], r: 5 }, [5, 0], [-1, 0]);
    expect(q[0]).toBeCloseTo(-5);
  });
});
