import { useEffect, useState } from 'react';
import type { ProblemDef } from '@/content/types';
import type { ExamRun } from '@/state/progress';
import { isCorrect } from '@/features/problem/AutoAnswer';
import { RubricCheck } from '@/features/problem/RubricCheck';
import { Markdown } from '@/ui/primitives/Markdown';
import { Panel } from '@/ui/primitives/Panel';

/** Califica: lo automático al momento y las demostraciones con la rúbrica. Avisa cuando todo tiene nota. */
export function ExamGrade({ run, problems, onDone }: { run: ExamRun; problems: ProblemDef[]; onDone: (scores: Record<string, number>) => void }) {
  const [scores, setScores] = useState<Record<string, number>>({});

  useEffect(() => {
    let alive = true;
    void Promise.all(
      problems.map(async (p) => {
        if (p.kind === 'proof') return null;
        const ok = await isCorrect(p, run.answers[p.id] ?? '').catch(() => false);
        return [p.id, ok ? 7 : 0] as const;
      }),
    ).then((auto) => alive && setScores((s) => ({ ...s, ...Object.fromEntries(auto.filter((x) => x !== null)) })));
    return () => { alive = false; };
  }, [problems, run.answers]);

  useEffect(() => {
    if (problems.every((p) => p.id in scores)) onDone(scores);
  }, [scores, problems, onDone]);

  const proofs = problems.filter((p) => p.kind === 'proof' && !(p.id in scores));
  return (
    <>
      <p className="muted">Califica tus demostraciones con honestidad: la rúbrica es la misma de la práctica.</p>
      {proofs.map((p) => (
        <Panel key={p.id}>
          <strong>{p.title}</strong>
          <Markdown text={p.statement} />
          {run.answers[p.id]?.trim() ? (
            <Markdown text={run.answers[p.id]} user className="prose preview" />
          ) : (
            <p className="muted small">La hiciste en papel: tenla a la mano.</p>
          )}
          {p.kind === 'proof' && <RubricCheck rubric={p.rubric} onScore={(s) => setScores((x) => ({ ...x, [p.id]: s }))} />}
        </Panel>
      ))}
    </>
  );
}
