import { useCallback, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { getModule, getProblem, problemsOf } from '@/content/load';
import { logProblems } from '@/features/notebook/blanks';
import { sceneOf } from '@/content/zones';
import { examPercent } from '@/state/mastery';
import { stepHint } from '@/state/forgive';
import { useProgress } from '@/state/progress';
import { pickReview, REVIEW_DAYS, REVIEW_MINUTES, reviewState } from '@/state/reviews';
import { Button } from '@/ui/primitives/Button';
import { Panel } from '@/ui/primitives/Panel';
import { Scene } from '@/ui/Scene';
import { ExamGrade } from '@/features/exam/ExamGrade';
import { ExamRun } from '@/features/exam/ExamRun';

/** Repaso espaciado de un módulo: 1 demostración y 3 problemas, 20 minutos. Si fallas, el módulo se reabre. */
export function ReviewPage() {
  const { moduleId = '' } = useParams();
  const navigate = useNavigate();
  const { exams, history, reviews, setExam, setReview, addAttempt } = useProgress();
  const [grading, setGrading] = useState(false);
  const mod = getModule(moduleId);
  const run = reviews[moduleId];

  const submit = useCallback(() => setGrading(true), []);
  const done = useCallback(
    (scores: Record<string, number>) => {
      if (!mod || !run) return;
      const percent = examPercent(Object.values(scores));
      const passed = percent >= mod.passScore;
      const at = new Date().toISOString();
      addAttempt({ kind: 'review', moduleId: mod.id, at, percent, passed, answers: run.answers, ...(run.hints ? { hints: run.hints } : {}),
        scores: Object.fromEntries(run.problemIds.map((id) => [id, scores[id] ?? 0])) });
      logProblems(run.problemIds, run.answers, scores);
      if (!passed) setExam(mod.id, { ...useProgress.getState().exams[mod.id], reopened: true });
      setReview(mod.id, undefined);
      navigate(`/historial/${encodeURIComponent(at)}`, { state: { fresh: true } }); // fresh: recién terminado, muestra la medalla
    },
    [mod, run, addAttempt, setExam, setReview, navigate],
  );

  if (!mod) return <p className="center muted">No existe el módulo {moduleId}.</p>;
  const state = reviewState(mod.id, exams[mod.id], history);
  const problems = run ? run.problemIds.map((id) => getProblem(id)).filter((p) => p !== undefined) : [];

  return (
    <main className="col">
      <Scene zone={mod.zone} background={sceneOf(mod)} />
      <Link to="/repasos" className="crumbs">← Repasos</Link>
      <h1 className="display">Repaso · {mod.id} {mod.title}</h1>
      {run && grading && <ExamGrade run={run} problems={problems} onDone={done} />}
      {run && !grading && (
        <ExamRun run={run} problems={problems} minutes={REVIEW_MINUTES} onSubmit={submit}
          onAnswer={(id, v) => setReview(mod.id, { ...run, answers: { ...run.answers, [id]: v } })}
          onHint={(id, by) => setReview(mod.id, stepHint(run, id, by))} />
      )}
      {!run && (
        <Panel>
          {!state ? (
            <p>Este módulo no tiene repasos pendientes: primero hay que dominarlo con el examen.</p>
          ) : !state.dueAt ? (
            <p className="ok">Consolidado: aprobaste los {REVIEW_DAYS.length} repasos.</p>
          ) : !state.due ? (
            <p>El repaso {state.stage + 1} toca el {new Date(state.dueAt).toLocaleDateString('es')}.</p>
          ) : (
            <>
              <p>
                Repaso {state.stage + 1} de {REVIEW_DAYS.length}: 3 problemas y 1 demostración al azar del módulo,{' '}
                {REVIEW_MINUTES} minutos, apruebas con {mod.passScore} %. Si no llegas, el módulo se reabre y
                hay que volver a presentar su examen (los módulos siguientes siguen abiertos). Las pistas bajan el tope del
                problema, igual que en el examen.
              </p>
              <Button onClick={() => setReview(mod.id, { startedAt: new Date().toISOString(), problemIds: pickReview(problemsOf(mod.id)), answers: {} })}>
                Empezar repaso
              </Button>
            </>
          )}
        </Panel>
      )}
    </main>
  );
}
