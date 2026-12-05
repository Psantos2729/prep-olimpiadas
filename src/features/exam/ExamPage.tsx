import { useCallback, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { getModule, getProblem, problemsOf } from '@/content/load';
import { isExamOnly } from '@/content/types';
import { examPercent, moduleStatus, retryWaitMs } from '@/state/mastery';
import { useProgress } from '@/state/progress';
import { Button } from '@/ui/primitives/Button';
import { Panel } from '@/ui/primitives/Panel';
import { ExamGrade } from './ExamGrade';
import { ExamResult } from './ExamResult';
import { ExamRun } from './ExamRun';

export function ExamPage() {
  const { moduleId = '' } = useParams();
  const { exams, setExam } = useProgress();
  const [grading, setGrading] = useState(false);
  const [result, setResult] = useState<{ percent: number; scores: Record<string, number> } | null>(null);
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
      setExam(mod.id, {
        best: Math.max(prev.best, percent),
        ...(prev.passedAt || passed ? { passedAt: prev.passedAt ?? at } : {}),
        ...(passed ? {} : { lastFailAt: at }),
      });
      setResult({ percent, scores });
    },
    [mod, setExam],
  );

  if (!mod) return <p className="center muted">No existe el módulo {moduleId}.</p>;
  const back = <Link to={`/modulo/${mod.id}`} className="small">← {mod.id} · {mod.title}</Link>;
  if (result) return <main className="col">{back}<ExamResult mod={mod} {...result} /></main>;
  if (moduleStatus(mod, exams) === 'locked') return <main className="col">{back}<p>Este examen aún está bloqueado.</p></main>;

  const examProblems = run ? run.problemIds.map((id) => getProblem(id)).filter((p) => p !== undefined) : [];
  const wait = retryWaitMs(rec);

  return (
    <main className="col">
      {back}
      <h1 className="display">Examen de dominio · {mod.id}</h1>
      {run && grading && <ExamGrade run={run} problems={examProblems} onDone={done} />}
      {run && !grading && (
        <ExamRun run={run} problems={examProblems} minutes={mod.examMinutes} onSubmit={submit}
          onAnswer={(id, v) => setExam(mod.id, { ...rec, run: { ...run, answers: { ...run.answers, [id]: v } } })} />
      )}
      {!run && (
        <Panel>
          <p>
            {problemsOf(mod.id).filter(isExamOnly).length} problemas, {mod.examMinutes} minutos, sin pistas. Cada problema
            vale 7 puntos y apruebas con {mod.passScore} %. Si repruebas, puedes volver a intentarlo en 1 hora.
          </p>
          {wait > 0 ? (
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
