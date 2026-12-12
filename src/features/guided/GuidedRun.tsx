import { useState } from 'react';
import type { GuidedProblem } from '@/content/guided';
import { useProgress } from '@/state/progress';
import { Button } from '@/ui/primitives/Button';
import { Markdown } from '@/ui/primitives/Markdown';
import { Panel } from '@/ui/primitives/Panel';
import { Step } from './Step';

/** Resuelve un problema paso a paso: cada paso aparece al terminar el anterior y los hechos quedan a la vista. */
export function GuidedRun({ g, onRestart }: { g: GuidedProblem; onRestart: () => void }) {
  const saveProblem = useProgress((s) => s.saveProblem);
  const [missed, setMissed] = useState<boolean[]>([]);
  const finished = missed.length === g.steps.length;
  const used = missed.filter(Boolean).length;

  function done(k: number, miss: boolean) {
    const next = [...missed.slice(0, k), miss];
    setMissed(next);
    if (next.length === g.steps.length) saveProblem(g.id, { solved: true, hintsUsed: next.filter(Boolean).length });
  }

  return (
    <>
      <Panel>
        <div className="row between">
          <strong>{g.title}</strong>
          <span className="row small"><span className="tag">{g.topic}</span><span className="tag">{g.source}</span></span>
        </div>
        <Markdown text={g.statement} />
      </Panel>
      <section className="panel quiz" aria-label="Pasos">
        <h2>Vamos paso a paso</h2>
        {g.steps.slice(0, missed.length + 1).map((s, k) => (
          <Step key={k} step={s} n={k + 1} total={g.steps.length} onDone={(miss) => done(k, miss)} />
        ))}
      </section>
      {finished && (
        <Panel className="enter">
          <p className="verdict verdict--ok">Problema resuelto</p>
          <p className="muted small">{used ? `Usaste la pista en ${used} de ${g.steps.length} pasos.` : 'Sin pistas.'}</p>
          <Markdown text={g.lesson} />
          <Button variant="ghost" onClick={onRestart}>Hacerlo otra vez</Button>
        </Panel>
      )}
    </>
  );
}
