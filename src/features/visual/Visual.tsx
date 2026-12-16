import { useState } from 'react';
import { visuals } from '@/content/visuals';
import { Button } from '@/ui/primitives/Button';
import { Panel } from '@/ui/primitives/Panel';
import { CasesView } from './CasesView';
import { GeoView } from './GeoView';
import { GridView } from './GridView';
import './visual.css';

/** Botón «Ver figura» para los problemas que la tienen. No da la idea, así que no cuenta como pista. */
export function Visual({ problemId }: { problemId: string }) {
  const [open, setOpen] = useState(false);
  const v = visuals[problemId];
  if (!v) return null;
  return open ? (
    <Panel className="enter viz">
      <div className="row between">
        <strong>{v.kind === 'geo' ? 'Figura: arrastra los puntos' : v.kind === 'cases' ? 'Casos pequeños' : 'Tablero'}</strong>
        <Button variant="ghost" onClick={() => setOpen(false)}>Cerrar</Button>
      </div>
      <p className="muted small">{v.note}</p>
      {v.kind === 'geo' ? <GeoView v={v} /> : v.kind === 'cases' ? <CasesView v={v} /> : <GridView v={v} />}
    </Panel>
  ) : (
    <Button variant="ghost" className="viz-open" onClick={() => setOpen(true)}>Ver figura</Button>
  );
}
