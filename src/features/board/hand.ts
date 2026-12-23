import { useRef, useState } from 'react';
import { snapTo, W, type Pt } from './draw';
import { boxOf, hits, onGrid, shift, type Box, type Scene, type Shape } from './scene';

const inside = ([x, y]: Pt, b: Box) => x >= b[0] && x <= b[2] && y >= b[1] && y <= b[3];
const around = (a: Pt, b: Pt): Box => [Math.min(a[0], b[0]), Math.min(a[1], b[1]), Math.max(a[0], b[0]), Math.max(a[1], b[1])];
/** Caja que encierra varios trazos. */
export const unite = (shapes: Shape[]): Box => {
  const all = shapes.map(boxOf);
  return [Math.min(...all.map((b) => b[0])), Math.min(...all.map((b) => b[1])), Math.max(...all.map((b) => b[2])), Math.max(...all.map((b) => b[3]))];
};
/** Los trazos y los demás de su grupo: una figura va con sus nombres. */
const together = (all: Shape[], some: Shape[]) => all.filter((s) => some.some((o) => o === s || (o.g !== undefined && o.g === s.g)));
/** Trazos con el centro dentro del recuadro: no hace falta encerrarlos perfecto. */
export const within = (shapes: Shape[], b: Box) => together(shapes, shapes.filter((s) => {
  const [x0, y0, x1, y1] = boxOf(s);
  return inside([(x0 + x1) / 2, (y0 + y1) / 2], b);
}));

/**
 * La mano: arrastrar un trazo lo mueve; arrastrar desde un lugar vacío dibuja un recuadro y lo que queda dentro
 * se mueve junto (una letra a mano suele ser varios trazos).
 */
export function useHand(get: () => Scene, set: (s: Scene) => void, grid: boolean) {
  const [picked, setPicked] = useState<Shape[]>([]);
  const [frame, setFrame] = useState<Box | null>(null);
  const drag = useRef<{ from: Pt; before: Scene; shapes: Shape[]; frame: Box | null } | null>(null);
  const alive = picked.filter((s) => get().shapes.includes(s)); // deshacer, borrar o recargar los deja fuera

  const down = (p: Pt, r: number) => {
    const before = get(), top = [...before.shapes].reverse().find((s) => hits(s, p, r));
    const keep = alive.length > 0 && (alive.some((s) => hits(s, p, r)) || (!top && inside(p, unite(alive))));
    const shapes = keep ? alive : top ? together(before.shapes, [top]) : [];
    drag.current = { from: p, before, shapes, frame: null };
    setPicked(shapes);
  };
  const move = (q: Pt) => {
    const d = drag.current;
    if (!d) return;
    const p: Pt = [Math.max(0, Math.min(W, q[0])), Math.max(0, Math.min(d.before.h, q[1]))]; // nada se pierde fuera
    if (!d.shapes.length) return setFrame((d.frame = around(d.from, p)));
    // Lo que estaba pegado a la cuadrícula sigue pegado; lo escrito a mano se mueve libre.
    const [dx, dy] = snapTo([p[0] - d.from[0], p[1] - d.from[1]], grid && d.shapes.some(onGrid));
    const moved = new Map(d.shapes.map((s) => [s, dx || dy ? shift(s, dx, dy) : s]));
    set({ ...d.before, shapes: d.before.shapes.map((s) => moved.get(s) ?? s) });
    setPicked([...moved.values()]);
  };
  /** Suelta: devuelve la escena de antes si algo se movió, para poder deshacerlo. */
  const up = (): Scene | null => {
    const d = drag.current;
    drag.current = null;
    setFrame(null);
    if (d?.frame) setPicked(within(d.before.shapes, d.frame));
    return d && get().shapes.some((s, i) => s !== d.before.shapes[i]) ? d.before : null;
  };
  const cancel = () => {
    if (drag.current?.shapes.length) set(drag.current.before);
    drag.current = null;
    setFrame(null);
  };
  return { down, move, up, cancel, clear: () => setPicked([]), busy: () => drag.current !== null, box: frame ?? (alive.length ? unite(alive) : null) };
}
