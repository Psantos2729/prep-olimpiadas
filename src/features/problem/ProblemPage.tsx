import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { getModule, getProblem, problemsOf } from '@/content/load';
import { isExamOnly } from '@/content/types';
import { moduleStatus } from '@/state/mastery';
import { useProgress } from '@/state/progress';
import { Markdown } from '@/ui/primitives/Markdown';
import { sceneOf } from '@/content/zones';
import { Panel } from '@/ui/primitives/Panel';
import { Scene } from '@/ui/Scene';
import { logProblems, markFailed, problemNote, problemNoteId } from '@/features/notebook/blanks';
import { Visual } from '@/features/visual/Visual';
import { Board } from '@/features/board/Board';
import { Patterns } from '@/features/patterns/Patterns';
import { topicOfModule } from '@/content/stuck';
import { MistakeBox } from '@/features/notebook/MistakeBox';
import { AutoAnswer } from './AutoAnswer';
import { Hints } from './Hints';
import { Stuck } from './Stuck';
import { Timer } from './Timer';
import { PROOF_PASS, ProofAnswer } from './ProofAnswer';

export function ProblemPage() {
  const { problemId = '' } = useParams();
  const { exams, saveProblem } = useProgress();
  const [hints, setHints] = useState(0);
  const [start] = useState(Date.now);
  const [stopAt, setStopAt] = useState<number>();
  const [finished, setFinished] = useState(false);
  const [gaveUp, setGaveUp] = useState(false);
  const [guessed, setGuessed] = useState(false);
  const [failed, setFailed] = useState(false); // fallaste al menos una vez: al terminar sale el cuaderno de errores
  const problem = getProblem(problemId);
  const mod = problem && getModule(problem.id.slice(0, 3));

  // Los problemas de examen no se abren sueltos: así el examen no se conoce de antemano.
  if (!problem || !mod || isExamOnly(problem)) return <p className="center muted">No existe el problema {problemId}.</p>;
  if (moduleStatus(mod, exams) === 'locked')
    return <p className="center muted">Este problema se abre al dominar el módulo anterior.</p>;

  const list = problemsOf(mod.id).filter((p) => !isExamOnly(p));
  const next = list[list.findIndex((p) => p.id === problem.id) + 1];
  const end = () => {
    setFinished(true);
    setStopAt((t) => t ?? Date.now());
    logProblems([problem.id]);
  };
  const fail = () => {
    setFailed(true);
    markFailed(problemNote(problem));
  };
  const finish = (solved: boolean, score?: number) => {
    if (!solved) fail();
    saveProblem(problem.id, { solved, hintsUsed: hints, seconds: Math.round((Date.now() - start) / 1000), ...(score !== undefined ? { score } : {}) });
    if (solved || score !== undefined) end();
  };
  // Abrir la solución o acertar adivinando: no cuenta como resuelto y se muestra la solución.
  const giveUp = () => {
    setGaveUp(true);
    finish(false);
    end();
  };

  return (
    <main className="col">
      <Scene zone={mod.zone} background={sceneOf(mod)} />
      <Link to={`/modulo/${mod.id}`} className="crumbs">← {mod.id} · {mod.title}</Link>
      <div className="row between">
        <h1 className="display">{problem.title}</h1>
        <span className="row small"><Timer start={start} stopAt={stopAt} /><span className="tag">{problem.source}</span></span>
      </div>
      <Panel>
        <Markdown text={problem.statement} />
      </Panel>
      <div className="row tools">
        <Board problemId={problem.id} />
        <Patterns />
        {!finished && <Stuck topic={topicOfModule(mod.id)} />}
      </div>
      <Visual problemId={problem.id} onIdea={!finished && hints < 2 ? () => setHints(hints + 1) : undefined} />

      {!finished && <Hints hints={problem.hints} shown={hints} onShow={() => setHints(hints + 1)} onSolution={giveUp} />}

      {gaveUp ? null : problem.kind === 'proof' ? (
        <ProofAnswer problem={problem} onScore={(s) => finish(s >= PROOF_PASS, s)} />
      ) : (
        !finished && <AutoAnswer problem={problem} onResult={(ok, g) => (g ? (setGuessed(true), giveUp()) : ok ? finish(true) : fail())} />
      )}

      {guessed && (
        <p role="status" className="verdict verdict--bad enter">Correcto, pero adivinaste: no cuenta como resuelto. Lee la solución y vuelve otro día.</p>
      )}
      {finished ? (
        <Panel className="enter">
          <strong>Solución modelo</strong>
          <Markdown text={problem.solution} />
          {problem.links?.length ? (
            <p className="small">
              Más:{' '}
              {problem.links.map((l) => (
                <a key={l.url} href={l.url} target="_blank" rel="noreferrer">{l.label} </a>
              ))}
            </p>
          ) : null}
          <Link className="small" to={`/cuaderno?editar=${encodeURIComponent(problemNoteId(problem.id))}`}>
            Guardado en tu cuaderno: anota qué intentaste y en qué fallaste →
          </Link>
        </Panel>
      ) : null}
      {finished && failed && <MistakeBox noteId={problemNoteId(problem.id)} />}

      <div className="row between">
        <Link to={`/modulo/${mod.id}`} className="btn btn--ghost">Volver al módulo</Link>
        {next && finished && <Link to={`/problema/${next.id}`} className="btn btn--primary">Siguiente problema</Link>}
      </div>
    </main>
  );
}
