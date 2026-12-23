import { describe, expect, it } from 'vitest';
import { unite, within } from './hand';
import { boxOf, onGrid, parseScene, shift, type Shape } from './scene';
import { written } from './BoardText';
import { corners, dropVertex, NO_TRI, triShape } from './triangle';

const base = { c: '#fff', w: 4 };
const pen: Shape = { t: 'pen', ...base, pts: [10, 20, 30, 5] };
const circle: Shape = { t: 'circle', ...base, a: [100, 100], b: [150, 100] };
const text: Shape = { t: 'text', c: '#fff', p: [300, 300], s: 'x = 2' };

describe('mano', () => {
  it('corre cualquier trazo sin deformarlo', () => {
    expect(shift(pen, 5, -5)).toMatchObject({ pts: [15, 15, 35, 0] });
    expect(shift(circle, 50, 0)).toMatchObject({ a: [150, 100], b: [200, 100] });
    expect(shift(text, 1, 2)).toMatchObject({ p: [301, 302], s: 'x = 2' });
  });
  it('encierra varios trazos y toma los que tienen el centro dentro', () => {
    expect(boxOf(circle)).toEqual([50, 50, 150, 150]);
    expect(unite([pen, circle])).toEqual([10, 5, 150, 150]);
    expect(within([pen, circle, text], [0, 0, 120, 120])).toEqual([pen, circle]);
  });
  it('distingue lo pegado a la cuadrícula de lo escrito a mano', () => {
    expect([onGrid(circle), onGrid(pen)]).toEqual([true, false]);
  });
});
describe('triángulo', () => {
  const tap = (t: typeof NO_TRI, x: number, y: number) => dropVertex({ ...t, from: [x, y], cur: [x, y] });
  it('con tres toques, o un lado arrastrado y un toque', () => {
    const taps = tap(tap(tap(NO_TRI, 0, 0), 100, 0), 50, 80);
    const side = tap(dropVertex({ pts: [], from: [0, 0], cur: [100, 0] }), 50, 80);
    expect(taps.pts).toEqual(side.pts);
    const s = triShape(taps, '#fff', 5);
    expect(s).toMatchObject({ t: 'pen', pts: [0, 0, 100, 0, 50, 80, 0, 0] });
    expect(parseScene({ h: 720, shapes: [s] })).not.toBeNull();
  });
  it('pide el nombre de cada vértice, hacia afuera del triángulo', () => {
    const v = corners({ t: 'pen', c: '#fff', w: 5, pts: [0, 0, 100, 0, 50, 90, 0, 0] });
    expect(v.map((k) => k.p)).toEqual([[0, 0], [100, 0], [50, 90]]);
    expect(v[2].out).toEqual([0, 1]);
    const A = written({ kind: 'vertice', value: ' A ', ...v[0] }, '#fff');
    expect(A).toMatchObject({ t: 'point', name: 'A', p: [0, 0] });
    expect(parseScene({ h: 720, shapes: [A] })).not.toBeNull();
  });
  it('sin nombre: el punto suelto se queda, el vértice no', () => {
    expect(written({ kind: 'punto', value: '', p: [5, 5] }, '#fff')).toMatchObject({ t: 'point', name: '' });
    expect(written({ kind: 'vertice', value: '', p: [5, 5] }, '#fff')).toBeNull();
  });
  it('un doble toque no repite el vértice', () => {
    expect(tap(tap(NO_TRI, 10, 10), 10, 10).pts).toHaveLength(1);
  });
});
