import { useCallback, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { getModule, getProblem, problemsOf } from '@/content/load';
import { logProblems } from '@/features/notebook/blanks';
import { isExamOnly } from '@/content/types';
import { examPercent, moduleStatus, retryWaitMs } from '@/state/mastery';
import { stepHint } from '@/state/forgive';
import { useProgress } from '@/state/progress';
import { Button } from '@/ui/primitives/Button';
import { isBoss, sceneOf, zoneOf } from '@/content/zones';
import { Panel } from '@/ui/primitives/Panel';
import { Scene } from '@/ui/Scene';
import { ExamGrade } from './ExamGrade';
import { ExamResult } from './ExamResult';
import { ExamRun } from './ExamRun';

export function ExamPage() {
  const { moduleId = '' } = useParams();
  const { exams, setExam, addAttempt } = useProgress();
  const [grading, setGrading] = useState(false);
  const [result, setResult] = useState<{ percent: number; scores: Record<string, number>; hintedAt?: string } | null>(null);
  const mod = getModule(moduleId);
  const rec = exams[moduleId] ?? { best: 0 };
  const run = rec.run;

  const submit = useCallback(() => setGrading(true), []);
  const done = useCallback(
    (scores: Record<string, number>) => {
      if (!mod) return;
      const percent = examPercent(Object.values(scores));
      const passed = percent >= mod.passScore;
      const at = new Date().toISOString();
      const prev = useProgress.getState().exams[mod.id] ?? { best: 0 };
      // Se guarda sin `run`: el examen terminó.
      // Aprobar tras un repaso fallido vuelve a empezar el calendario de repasos.
      const passedAt = passed && (prev.reopened || !prev.passedAt) ? at : prev.passedAt;
      setExam(mod.id, {
        best: Math.max(prev.best, percent),
        ...(passedAt ? { passedAt } : {}),
        ...(prev.reopened && !passed ? { reopened: true } : {}),
        ...(passed ? {} : { lastFailAt: at }),
      });
      const run = prev.run;
      addAttempt({ kind: 'exam', moduleId: mod.id, at, percent, passed, answers: run?.answers ?? {}, ...(run?.hints ? { hints: run.hints } : {}),
        scores: Object.fromEntries((run?.problemIds ?? Object.keys(scores)).map((id) => [id, scores[id] ?? 0])) });
      logProblems(run?.problemIds ?? Object.keys(scores), run?.answers, scores);
      setResult({ percent, scores, ...(Object.values(run?.hints ?? {}).some((n) => n > 0) ? { hintedAt: at } : {}) });
    },
    [mod, setExam, addAttempt],
  );

  if (!mod) return <p className="center muted">No existe el módulo {moduleId}.</p>;
  const boss = isBoss(mod);
  const back = (
    <>
      <Scene zone={mod.zone} background={sceneOf(mod, boss)} />
      <Link to={`/modulo/${mod.id}`} className="crumbs">← {mod.id} · {mod.title}</Link>
    </>
  );
  if (result) return <main className="col">{back}<ExamResult mod={mod} {...result} /></main>;
  if (moduleStatus(mod, exams) === 'locked') return <main className="col">{back}<p>Este examen aún está bloqueado.</p></main>;

  const examProblems = run ? run.problemIds.map((id) => getProblem(id)).filter((p) => p !== undefined) : [];
  const wait = retryWaitMs(rec);

  return (
    <main className="col">
      {back}
      <h1 className="display">{boss ? `☠ ${zoneOf(mod.zone).enemy}` : `Examen de dominio · ${mod.id}`}</h1>
      {boss && !run && <p className="muted">El guardián de {zoneOf(mod.zone).name}. Vencerlo es dominar {mod.id} y abrir la zona siguiente.</p>}
      {run && grading && <ExamGrade run={run} problems={examProblems} onDone={done} />}
      {run && !grading && (
        <ExamRun run={run} problems={examProblems} minutes={mod.examMinutes} onSubmit={submit}
          onAnswer={(id, v) => setExam(mod.id, { ...rec, run: { ...run, answers: { ...run.answers, [id]: v } } })}
          onHint={(id, by) => setExam(mod.id, { ...rec, run: stepHint(run, id, by) })} />
      )}
      {!run && (
        <Panel>
          <p>
            {problemsOf(mod.id).filter(isExamOnly).length} problemas, {mod.examMinutes} minutos. Cada problema
            vale 7 puntos y apruebas con {mod.passScore} %. Puedes abrir pistas, pero bajan el tope del problema (idea
            pequeña, máx. 5; idea grande, máx. 3; solución, 0). Si repruebas, puedes volver a intentarlo en 1 hora.
          </p>
          {problemsOf(mod.id).filter(isExamOnly).length === 0 ? (
            <p className="warn">Este examen todavía no tiene problemas: llega con el contenido del módulo.</p>
          ) : wait > 0 ? (
            <p className="warn">Podrás volver a presentarlo en {Math.ceil(wait / 60_000)} minutos.</p>
          ) : (
            <Button onClick={() => setExam(mod.id, { ...rec, run: { startedAt: new Date().toISOString(), problemIds: problemsOf(mod.id).filter(isExamOnly).map((p) => p.id), answers: {} } })}>
              Empezar ahora
            </Button>
          )}
        </Panel>
      )}
    </main>
  );
}
