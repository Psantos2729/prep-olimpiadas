import { useRef, useState } from 'react';
import type { Snap } from './draw';

const LIMIT = 30; // cada estado es una copia de la pizarra: con 30 basta y no se come la memoria

/** Deshacer y rehacer: se guarda una copia antes de cada trazo, texto, hoja nueva o borrado. */
export function useHistory(current: () => Snap, apply: (s: Snap) => void) {
  const back = useRef<Snap[]>([]);
  const fwd = useRef<Snap[]>([]);
  const [, bump] = useState(0); // solo para que los botones se activen o apaguen
  const record = () => {
    back.current = [...back.current.slice(1 - LIMIT), current()];
    fwd.current = [];
    bump((n) => n + 1);
  };
  const move = (from: typeof back, to: typeof back) => {
    const s = from.current.pop();
    if (!s) return;
    to.current.push(current());
    apply(s);
    bump((n) => n + 1);
  };
  return {
    record,
    undo: () => move(back, fwd),
    redo: () => move(fwd, back),
    canUndo: back.current.length > 0,
    canRedo: fwd.current.length > 0,
  };
}
