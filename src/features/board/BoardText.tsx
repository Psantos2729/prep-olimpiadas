import { useEffect, useRef } from 'react';
import { W, type Pt } from './draw';
import type { Named } from './figures';
import { labelAt, type Shape } from './scene';

/** Lo que se está escribiendo: un texto suelto, o el nombre de un punto o vértice (con los vértices que faltan). */
export interface Writing { kind: 'texto' | 'punto' | 'vertice'; p: Pt; value: string; out?: Pt; label?: string; g?: number; rest?: Named[] }

/** El trazo que queda al terminar de escribir. Un punto sin nombre se queda; un vértice sin nombre, no. */
export function written({ kind, p, value, out, g }: Writing, c: string): Shape | null {
  const s = value.trim();
  if (kind === 'punto' || (kind === 'vertice' && s)) return { t: 'point', c, p, name: s, ...(out && { out }), ...(g && { g }) };
  return s ? { t: 'text', c, p, s: value } : null;
}

interface Props {
  text: Writing; h: number; color: string;
  change: (value: string) => void; done: (next: boolean) => void; cancel: () => void;
}

/** Cuadro para escribir sobre la pizarra. Enter lo deja puesto (y pasa al siguiente nombre); Esc cancela. */
export function BoardText({ text, h, color, change, done, cancel }: Props) {
  const box = useRef<HTMLTextAreaElement>(null);
  useEffect(() => box.current?.focus(), [text.p]);
  const named = text.kind !== 'texto';
  const [x, y] = named ? labelAt(text) : text.p;
  const hint = text.label ?? (named ? 'Nombre' : 'Escribe y presiona Enter');
  return (
    <textarea ref={box} className={`board-text ${named ? 'board-text--name' : ''}`} rows={1} value={text.value} placeholder={hint}
      aria-label={named ? `${hint}: escribe su nombre` : 'Texto para la pizarra'} maxLength={named ? 6 : undefined}
      style={{ left: `${(x / W) * 100}%`, top: `${(y / h) * 100}%`, color }}
      onChange={(e) => change(e.target.value)} onBlur={() => done(false)}
      onKeyDown={(e) => {
        if (e.key === 'Escape') cancel();
        if (e.key === 'Enter' && (named || !e.shiftKey)) { e.preventDefault(); done(true); }
      }} />
  );
}
