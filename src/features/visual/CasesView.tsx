import { useState } from 'react';
import type { CasesVisual } from './types';

/** Casos pequeños: mueves el deslizador y aparecen más filas. */
export function CasesView({ v }: { v: CasesVisual }) {
  const [n, setN] = useState(Math.min(v.to, v.from + 5));
  const rows = Array.from({ length: n - v.from + 1 }, (_, k) => v.from + k);
  return (
    <>
      <label className="row small">
        Hasta n = <strong>{n}</strong>
        <input type="range" min={v.from} max={v.to} value={n} onChange={(e) => setN(Number(e.target.value))} />
      </label>
      <div className="viz-table">
        <table>
          <thead><tr>{v.columns.map((c) => <th key={c}>{c}</th>)}</tr></thead>
          <tbody>
            {rows.map((r) => <tr key={r}>{v.row(r).map((x, k) => <td key={k}>{x}</td>)}</tr>)}
          </tbody>
        </table>
      </div>
    </>
  );
}
