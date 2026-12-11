import { useState } from 'react';
import { COMPETITIONS, LEVELS, TOPICS, sourceSearch, type BankProblem } from '@/content/bank';
import { Hints } from '@/features/problem/Hints';
import { useProgress } from '@/state/progress';
import { Button } from '@/ui/primitives/Button';
import { Markdown } from '@/ui/primitives/Markdown';
import { Panel } from '@/ui/primitives/Panel';

/** Un problema del banco abierto: enunciado, pistas por niveles y marcar cómo te fue. */
export function BankItem({ p }: { p: BankProblem }) {
  const { problems, saveProblem } = useProgress();
  const [hints, setHints] = useState(0);
  const done = problems[p.id];
  const mark = (solved: boolean) => saveProblem(p.id, { solved, hintsUsed: hints });

  return (
    <Panel className="enter">
      <div className="row between">
        <strong>{COMPETITIONS[p.competition] ?? p.competition} {p.year} · Problema {p.number}</strong>
        <span className="row small">
          <span className="tag">{TOPICS[p.topic]}</span>
          <span className="tag">{LEVELS[p.level]}</span>
        </span>
      </div>
      <Markdown text={p.statement} />
      {!p.verified && (
        <p className="muted small">Redacción propia; falta cotejarla con el enunciado oficial.</p>
      )}
      <Hints hints={p.hints} shown={hints} onShow={() => setHints(hints + 1)}
        onSolution={() => window.open(sourceSearch(p), '_blank', 'noopener')} solutionLabel="Buscar soluciones en AoPS ↗" />
      <div className="row">
        <Button onClick={() => mark(true)}>Lo resolví</Button>
        <Button variant="ghost" onClick={() => mark(false)}>Lo intenté, sin resolver</Button>
        {done && (
          <span className={`small ${done.solved ? 'ok' : 'muted'}`}>
            {done.solved ? '✓ resuelto' : `${done.attempts} intento${done.attempts === 1 ? '' : 's'}`}
          </span>
        )}
      </div>
    </Panel>
  );
}
