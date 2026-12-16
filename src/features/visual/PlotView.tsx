import { useState } from 'react';
import { H, W } from './GeoView';
import type { PlotVisual } from './types';

const N = 240; // muestras por curva

/** Gráfica: cada curva es una polilínea; se corta donde la función no existe o se sale mucho del recuadro. */
export function PlotView({ v }: { v: PlotVisual }) {
  const [p, setP] = useState(() => Object.fromEntries(v.params.map((q) => [q.name, q.value])));
  const [x0, x1] = v.x, [y0, y1] = v.y;
  const sx = (x: number) => ((x - x0) / (x1 - x0)) * W, sy = (y: number) => H - ((y - y0) / (y1 - y0)) * H;

  const paths = v.fns.map((fn) => {
    let d = '', pen = false;
    for (let k = 0; k <= N; k++) {
      const x = x0 + ((x1 - x0) * k) / N, y = fn.f(x, p);
      const ok = Number.isFinite(y) && y > y0 - (y1 - y0) && y < y1 + (y1 - y0);
      if (ok) d += `${pen ? 'L' : 'M'}${sx(x).toFixed(2)} ${sy(y).toFixed(2)} `;
      pen = ok;
    }
    return d;
  });

  return (
    <>
      {v.params.map((q) => (
        <label key={q.name} className="row small">
          {q.name} = <strong>{p[q.name].toFixed(2).replace('.', ',')}</strong>
          <input type="range" min={q.min} max={q.max} step={(q.max - q.min) / 200} value={p[q.name]}
            onChange={(e) => setP({ ...p, [q.name]: Number(e.target.value) })} />
        </label>
      ))}
      <svg className="viz-geo" viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Gráfica de funciones">
        {y0 < 0 && y1 > 0 && <line className="viz-muted viz-thin" x1={0} y1={sy(0)} x2={W} y2={sy(0)} />}
        {x0 < 0 && x1 > 0 && <line className="viz-muted viz-thin" x1={sx(0)} y1={0} x2={sx(0)} y2={H} />}
        {paths.map((d, k) => <path key={k} d={d} className={`viz-${v.fns[k].tone ?? 'amber'} viz-curve`} />)}
        <text className="viz-axis" x={1} y={H - 1.5}>x: {String(x0).replace('.', ',')} a {String(x1).replace('.', ',')}</text>
        <text className="viz-axis" x={1} y={4}>y: {String(y0).replace('.', ',')} a {String(y1).replace('.', ',')}</text>
      </svg>
      <ul className="viz-measures">
        {v.fns.map((fn) => <li key={fn.label}><span className={`viz-key viz-${fn.tone ?? 'amber'}`}>■</span> {fn.label}</li>)}
        {v.measures?.(p).map(([label, value]) => <li key={label}><span className="muted">{label}</span> <strong>{value}</strong></li>)}
      </ul>
    </>
  );
}
