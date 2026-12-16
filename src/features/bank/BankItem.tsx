import { useState } from 'react';
import { COMPETITIONS, LEVELS, TOPICS, sourceSearch, type BankProblem } from '@/content/bank';
import { bankNote, markFailed, problemNoteId } from '@/features/notebook/blanks';
import { MistakeBox } from '@/features/notebook/MistakeBox';
import { Hints } from '@/features/problem/Hints';
import { Visual } from '@/features/visual/Visual';
import { Board } from '@/features/board/Board';
import { Patterns } from '@/features/patterns/Patterns';
import { Stuck } from '@/features/problem/Stuck';
import { useProgress } from '@/state/progress';
import { Button } from '@/ui/primitives/Button';
import { Markdown } from '@/ui/primitives/Markdown';
import { Panel } from '@/ui/primitives/Panel';

/** Un problema del banco abierto: enunciado, pistas por niveles y marcar cómo te fue. */
export function BankItem({ p }: { p: BankProblem }) {
  const { problems, notes, saveProblem, saveNote } = useProgress();
  const [hints, setHints] = useState(0);
  const [failed, setFailed] = useState(false);
  const [showSolution, setShowSolution] = useState(false);
  const done = problems[p.id];
  const openSolution = () => setShowSolution(true);
  const mark = (solved: boolean) => {
    saveProblem(p.id, { solved, hintsUsed: showSolution ? 3 : hints }); // ver la solución cuenta como ayuda nivel 3
    if (!solved) {
      markFailed(bankNote(p));
      setFailed(true);
    } else if (!notes.some((n) => n.id === problemNoteId(p.id))) saveNote(bankNote(p)); // entra al cuaderno
  };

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
      <Visual problemId={p.id} />
      <div className="row tools">
        <Board problemId={p.id} />
        <Patterns />
        <Stuck topic={p.topic} />
      </div>
      {!p.verified && (
        <p className="muted small">Redacción propia; falta cotejarla con el enunciado oficial.</p>
      )}
      {p.solution ? (
        <>
          {!showSolution && <Hints hints={p.hints} shown={hints} onShow={() => setHints(hints + 1)} onSolution={openSolution} solutionLabel="Solución paso a paso" />}
          {showSolution ? (
            <div className="hint enter">
              <strong className="warn small">Solución paso a paso</strong>
              <Markdown text={p.solution} />
              <a className="small" href={sourceSearch(p)} target="_blank" rel="noreferrer">Otras soluciones en AoPS ↗</a>
            </div>
          ) : (
            hints < 2 && <Button variant="ghost" onClick={openSolution}>Ver la solución paso a paso ya</Button>
          )}
        </>
      ) : (
        <Hints hints={p.hints} shown={hints} onShow={() => setHints(hints + 1)}
          onSolution={() => window.open(sourceSearch(p), '_blank', 'noopener')} solutionLabel="Buscar soluciones en AoPS ↗" />
      )}
      <div className="row">
        <Button onClick={() => mark(true)}>Lo resolví</Button>
        <Button variant="ghost" onClick={() => mark(false)}>Lo intenté, sin resolver</Button>
        {done && (
          <span className={`small ${done.solved ? 'ok' : 'muted'}`}>
            {done.solved ? '✓ resuelto' : `${done.attempts} intento${done.attempts === 1 ? '' : 's'}`}
          </span>
        )}
      </div>
      {failed && <MistakeBox noteId={problemNoteId(p.id)} />}
    </Panel>
  );
}
