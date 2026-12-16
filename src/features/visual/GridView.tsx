import { useState } from 'react';
import { Button } from '@/ui/primitives/Button';
import type { GridVisual } from './types';

/** Tablero: tocas una casilla para cambiarla de color; los botones la pintan entera con un patrón. */
export function GridView({ v }: { v: GridVisual }) {
  const blank = () => Array.from({ length: v.rows }, () => Array<number>(v.cols).fill(0));
  const [cells, setCells] = useState(blank);
  const tap = (r: number, c: number) =>
    setCells(cells.map((row, i) => (i !== r ? row : row.map((x, j) => (j === c ? (x + 1) % (v.colors + 1) : x)))));

  return (
    <>
      <div className="viz-grid" style={{ gridTemplateColumns: `repeat(${v.cols}, 1fr)` }}>
        {cells.flatMap((row, r) => row.map((x, c) => (
          <button key={`${r}-${c}`} type="button" className={`viz-cell viz-cell--${x}`}
            aria-label={`Casilla fila ${r + 1}, columna ${c + 1}${x ? `, color ${x}` : ''}`} onClick={() => tap(r, c)} />
        )))}
      </div>
      <div className="row">
        {v.presets?.map((p) => (
          <Button key={p.label} variant="ghost" onClick={() => setCells(cells.map((row, r) => row.map((_, c) => p.fill(r + 1, c + 1))))}>
            {p.label}
          </Button>
        ))}
        <Button variant="ghost" onClick={() => setCells(blank())}>Borrar</Button>
      </div>
      {v.check && <p role="status" className="small">{v.check(cells)}</p>}
    </>
  );
}
