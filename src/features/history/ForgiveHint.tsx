import { useState } from 'react';
import type { ModuleDef, ProblemDef } from '@/content/types';
import { isCorrect } from '@/features/problem/AutoAnswer';
import { RubricCheck } from '@/features/problem/RubricCheck';
import { forgiveHint, rawProofScore } from '@/state/forgive';
import { useProgress, type Attempt } from '@/state/progress';
import { HoldButton } from '@/ui/primitives/HoldButton';

/** Anula la última ayuda abierta sin querer en un intento terminado. Si no se sabe la nota sin tope, pide la rúbrica. */
export function ForgiveHint({ attempt, problem: p, mod }: { attempt: Attempt; problem: ProblemDef; mod: ModuleDef }) {
  const [rubric, setRubric] = useState(false);
  const apply = (raw: number) => {
    setRubric(false);
    useProgress.setState((s) => forgiveHint(s, attempt.at, p.id, raw, mod.passScore));
  };

  async function recover() {
    if (p.kind !== 'proof') return apply((await isCorrect(p, attempt.answers[p.id] ?? '').catch(() => false)) ? 7 : 0);
    const raw = rawProofScore(attempt, p.id, useProgress.getState().calibration);
    if (raw === undefined) setRubric(true);
    else apply(raw);
  }

  if (rubric && p.kind === 'proof') return <RubricCheck rubric={p.rubric} problemId={p.id} onScore={apply} />;
  return <HoldButton onHold={() => void recover()}>¿Fue sin querer? Mantén 5 s y recupera tus puntos</HoldButton>;
}
