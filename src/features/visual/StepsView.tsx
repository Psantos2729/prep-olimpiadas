import { useState } from 'react';
import { Button } from '@/ui/primitives/Button';
import { drawShape, H, W } from './GeoView';
import type { Steps } from './types';

/** La idea en cuadros: avanzas y retrocedes con los botones. */
export function StepsView({ steps }: { steps: Steps }) {
  const [k, setK] = useState(0);
  const f = steps.frames[k];
  return (
    <div className="viz-steps">
      {f.shapes && (
        <svg className="viz-geo" viewBox={`0 0 ${W} ${H}`} role="img" aria-label={f.caption}>{f.shapes.map(drawShape)}</svg>
      )}
      {f.cells && (
        <div className="viz-grid" style={{ gridTemplateColumns: `repeat(${f.cells[0].length}, 1fr)` }} aria-hidden>
          {f.cells.flat().map((x, i) => <span key={i} className={`viz-cell viz-cell--${x}`} />)}
        </div>
      )}
      <p role="status"><strong className="accent">Paso {k + 1} de {steps.frames.length}.</strong> {f.caption}</p>
      <div className="row">
        <Button variant="ghost" disabled={k === 0} onClick={() => setK(k - 1)}>← Anterior</Button>
        <Button disabled={k === steps.frames.length - 1} onClick={() => setK(k + 1)}>Siguiente →</Button>
      </div>
    </div>
  );
}
