import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { getModule, getProblem, problemsOf } from '@/content/load';
import { isExamOnly } from '@/content/types';
import { moduleStatus } from '@/state/mastery';
import { useProgress } from '@/state/progress';
import { Button } from '@/ui/primitives/Button';
import { Markdown } from '@/ui/primitives/Markdown';
import { sceneOf } from '@/content/zones';
import { Panel } from '@/ui/primitives/Panel';
import { Scene } from '@/ui/Scene';
import { problemNote } from '@/features/notebook/blanks';
import { AutoAnswer } from './AutoAnswer';
import { Hints } from './Hints';
import { PROOF_PASS, ProofAnswer } from './ProofAnswer';

export function ProblemPage() {
  const { problemId = '' } = useParams();
  const { exams, saveProblem, saveNote } = useProgress();
  const [hints, setHints] = useState(0);
  const [finished, setFinished] = useState(false);
  const problem = getProblem(problemId);
  const mod = problem && getModule(problem.id.slice(0, 3));

  // Los problemas de examen no se abren sueltos: así el examen no se conoce de antemano.
  if (!problem || !mod || isExamOnly(problem)) return <p className="center muted">No existe el problema {problemId}.</p>;
  if (moduleStatus(mod, exams) === 'locked')
    return <p className="center muted">Este problema se abre al dominar el módulo anterior.</p>;

  const list = problemsOf(mod.id).filter((p) => !isExamOnly(p));
  const next = list[list.findIndex((p) => p.id === problem.id) + 1];
  const note = problemNote(problem);
  const end = () => {
    setFinished(true);
    // Al terminar, el problema entra solo al cuaderno; si ya estaba, no se pisa lo que anotaste.
    if (!useProgress.getState().notes.some((n) => n.id === note.id)) saveNote(note);
  };
  const finish = (solved: boolean, score?: number) => {
    saveProblem(problem.id, { solved, hintsUsed: hints, ...(score !== undefined ? { score } : {}) });
    if (solved || score !== undefined) end();
  };

  return (
    <main className="col">
      <Scene zone={mod.zone} background={sceneOf(mod)} />
      <Link to={`/modulo/${mod.id}`} className="crumbs">← {mod.id} · {mod.title}</Link>
      <div className="row between">
        <h1 className="display">{problem.title}</h1>
        <span className="tag">{problem.source}</span>
      </div>
      <Panel>
        <Markdown text={problem.statement} />
      </Panel>

      {!finished && <Hints hints={problem.hints} shown={hints} onShow={() => setHints(hints + 1)} />}

      {problem.kind === 'proof' ? (
        <ProofAnswer problem={problem} onScore={(s) => finish(s >= PROOF_PASS, s)} />
      ) : (
        !finished && <AutoAnswer problem={problem} onResult={(ok) => ok && finish(true)} />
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
          <Link className="small" to={`/cuaderno?editar=${encodeURIComponent(note.id)}`}>
            Guardado en tu cuaderno: anota qué intentaste y en qué fallaste →
          </Link>
        </Panel>
      ) : (
        problem.kind !== 'proof' && (
          <Button variant="ghost" onClick={() => { finish(false); end(); }}>
            Me rindo: ver la solución
          </Button>
        )
      )}

      <div className="row between">
        <Link to={`/modulo/${mod.id}`} className="btn btn--ghost">Volver al módulo</Link>
        {next && finished && <Link to={`/problema/${next.id}`} className="btn btn--primary">Siguiente problema</Link>}
      </div>
    </main>
  );
}
