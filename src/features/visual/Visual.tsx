import { useState } from 'react';
import { ideas, visuals } from '@/content/visuals';
import { Button } from '@/ui/primitives/Button';
import { Panel } from '@/ui/primitives/Panel';
import { CasesView } from './CasesView';
import { GeoView } from './GeoView';
import { GridView } from './GridView';
import { PlotView } from './PlotView';
import { StepsView } from './StepsView';
import './visual.css';

const TITLE = { geo: 'Figura: arrastra los puntos', cases: 'Casos pequeños', grid: 'Tablero', plot: 'Gráfica: mueve los deslizadores' };

/**
 * «Ver figura» (no da la idea, es libre) y «Ver la idea paso a paso», que cuenta como una pista: llama a `onIdea`
 * la primera vez. Sin `onIdea` es libre (ya viste las pistas o terminaste el problema).
 */
export function Visual({ problemId, onIdea }: { problemId: string; onIdea?: () => void }) {
  const [open, setOpen] = useState<'fig' | 'idea' | null>(null);
  const v = visuals[problemId], idea = ideas[problemId];
  const [seen, setSeen] = useState(false);
  if (!v && !idea) return null;
  const close = <Button variant="ghost" onClick={() => setOpen(null)}>Cerrar</Button>;

  if (open === 'fig' && v)
    return (
      <Panel className="enter viz">
        <div className="row between"><strong>{TITLE[v.kind]}</strong>{close}</div>
        <p className="muted small">{v.note}</p>
        {v.kind === 'geo' ? <GeoView v={v} /> : v.kind === 'cases' ? <CasesView v={v} />
          : v.kind === 'plot' ? <PlotView v={v} /> : <GridView v={v} />}
      </Panel>
    );
  if (open === 'idea' && idea)
    return (
      <Panel className="enter viz">
        <div className="row between"><strong>La idea, paso a paso</strong>{close}</div>
        <StepsView steps={idea} />
      </Panel>
    );
  return (
    <div className="row">
      {v && <Button variant="ghost" onClick={() => setOpen('fig')}>Ver figura</Button>}
      {idea && (
        <Button variant="ghost" onClick={() => { if (!seen) onIdea?.(); setSeen(true); setOpen('idea'); }}>
          Ver la idea paso a paso{seen || !onIdea ? '' : ' (cuenta como pista)'}
        </Button>
      )}
    </div>
  );
}
