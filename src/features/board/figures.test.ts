import { describe, expect, it } from 'vitest';
import { written } from './BoardText';
import type { Pt } from './draw';
import { build, dropVertex, FIGURES, iconOf, NOTHING, type Placing } from './figures';
import { parseScene } from './scene';

const fig = (id: string) => FIGURES.find((f) => f.id === id)!;
const dist = (a: Pt, b: Pt) => Math.hypot(a[0] - b[0], a[1] - b[1]);
const tap = (t: Placing, p: Pt) => dropVertex({ ...t, from: p, cur: p });
/** Vértices de la figura puesta con estos toques. */
const poly = (id: string, taps: Pt[]) => build(fig(id), taps.reduce(tap, NOTHING), '#fff', 5).names.filter((n) => n.label !== 'Centro').map((n) => n.p);
const sides = (v: Pt[]) => v.map((p, i) => Math.round(dist(p, v[(i + 1) % v.length])));
const A: Pt = [100, 400], B: Pt = [300, 400];

describe('poner una figura', () => {
  it('con toques, o arrastrando el primer lado', () => {
    const taps = [A, B, [200, 250] as Pt].reduce(tap, NOTHING);
    expect(taps.pts).toEqual(tap(dropVertex({ pts: [], from: A, cur: B }), [200, 250]).pts);
    expect(build(fig('triangulo'), taps, '#fff', 5)).toMatchObject({ done: true, shapes: [{ t: 'pen', pts: [100, 400, 300, 400, 200, 250, 100, 400] }] });
  });
  it('un doble toque no repite el vértice, y a medias no termina', () => {
    const one = tap(tap(NOTHING, A), A);
    expect(one.pts).toHaveLength(1);
    expect(build(fig('cuadrado'), { ...one, cur: B }, '#fff', 5).done).toBe(false);
  });
});
describe('biblioteca', () => {
  it('regulares: lados iguales y hacia arriba', () => {
    expect(poly('cuadrado', [A, B])).toEqual([A, B, [300, 200], [100, 200]]);
    for (const id of ['equilatero', 'pentagono', 'hexagono']) expect(new Set(sides(poly(id, [A, B])))).toEqual(new Set([200]));
  });
  it('cada una cumple su definición aunque el tercer toque no sea exacto', () => {
    expect(poly('isosceles', [A, B, [260, 100]])[2]).toEqual([200, 100]);
    expect(poly('trirect', [A, B, [150, 100]])[2]).toEqual([100, 100]);
    expect(poly('rectangulo', [A, B, [350, 300]])).toEqual([A, B, [300, 300], [100, 300]]);
    expect(poly('paralelogramo', [A, B, [350, 300]])[3]).toEqual([150, 300]);
    expect(poly('trapecio', [A, B, [250, 300]])[3]).toEqual([150, 300]);
    expect(new Set(sides(poly('rombo', [A, B, [420, 310]])))).toEqual(new Set([200]));
  });
  it('circunscrita pasa por los vértices e inscrita toca los lados', () => {
    const v: Pt[] = [[0, 0], [400, 0], [0, 300]];
    const [o, i] = ['circunscrita', 'inscrita'].map((id) => build(fig(id), v.reduce(tap, NOTHING), '#fff', 5));
    expect(o.names.at(-1)).toMatchObject({ p: [200, 150], label: 'Centro' });
    expect(i.shapes[1]).toMatchObject({ t: 'circle', a: [100, 100], b: [200, 100] });
    expect(build(fig('circunscrita'), ([[0, 0], [100, 0], [200, 0]] as Pt[]).reduce(tap, NOTHING), '#fff', 5).shapes).toHaveLength(1);
  });
  it('todas se guardan bien y tienen icono', () => {
    for (const f of FIGURES) {
      const { shapes, names, done } = build(f, { ...NOTHING, pts: f.sample }, '#fff', 5);
      expect(done && names.length > 0, f.id).toBe(true);
      const dots = names.map((n) => written({ kind: 'vertice', value: 'A', g: 7, ...n }, '#fff'));
      expect(parseScene({ h: 720, shapes: [...shapes, ...dots] }), f.id).not.toBeNull();
      expect(iconOf(f), f.id).not.toMatch(/NaN|undefined/);
    }
  });
});
describe('nombres', () => {
  it('sin nombre: el punto suelto se queda, el vértice no', () => {
    expect(written({ kind: 'punto', value: '', p: [5, 5] }, '#fff')).toMatchObject({ t: 'point', name: '' });
    expect(written({ kind: 'vertice', value: '', p: [5, 5] }, '#fff')).toBeNull();
    expect(written({ kind: 'vertice', value: ' A ', p: [5, 5], out: [0, 1] }, '#fff')).toMatchObject({ name: 'A', out: [0, 1] });
  });
});
