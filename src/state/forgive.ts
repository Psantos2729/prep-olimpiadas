import { capScore, examPercent } from './mastery';
import type { Attempt, Calibration, ExamRun, ProgressData } from './progress';

/** Mueve el nivel de ayuda del problema `id`: +1 abre el siguiente (máximo 3, la solución), -1 anula el último. */
export const stepHint = (run: ExamRun, id: string, by: 1 | -1): ExamRun => ({
  ...run,
  hints: { ...run.hints, [id]: Math.min(Math.max((run.hints?.[id] ?? 0) + by, 0), 3) },
});

/**
 * Nota de una demostración antes del tope de las pistas. El intento solo guarda la nota ya recortada, pero la
 * calibración guardó la de la rúbrica. undefined si no se sabe (con la solución abierta nunca se calificó).
 */
export function rawProofScore(a: Attempt, id: string, calibration: Calibration[]): number | undefined {
  const level = a.hints?.[id] ?? 0;
  const c = calibration.filter((x) => x.problemId === id && x.at <= a.at).at(-1);
  return c && level < 3 && capScore(c.score, level) === a.scores[id] ? c.score : undefined;
}

/**
 * Anula la última ayuda abierta en un problema de un intento ya terminado y recalcula su nota. Solo sube: si ahora
 * alcanza, el examen queda aprobado, o el módulo que un repaso había reabierto vuelve a quedar dominado.
 */
export function forgiveHint(s: ProgressData, at: string, id: string, raw: number, passScore: number): Partial<ProgressData> {
  const a = s.history.find((x) => x.at === at);
  const level = a?.hints?.[id] ?? 0;
  if (!a || level < 1) return {};
  const scores = { ...a.scores, [id]: Math.max(a.scores[id], capScore(raw, level - 1)) };
  const percent = examPercent(Object.values(scores));
  const passed = a.passed || percent >= passScore;
  const history = s.history.map((x) => (x === a ? { ...a, scores, percent, passed, hints: { ...a.hints, [id]: level - 1 } } : x));

  const rec = { ...(s.exams[a.moduleId] ?? { best: 0 }) };
  if (a.kind === 'exam') rec.best = Math.max(rec.best, percent);
  // Un repaso fallado después de este intento sigue mandando: el módulo se queda reabierto.
  const failedLater = history.some((x) => x.kind === 'review' && x.moduleId === a.moduleId && !x.passed && x.at > at);
  if (passed && !a.passed && !failedLater) {
    if (a.kind === 'exam' && (rec.reopened || !rec.passedAt)) rec.passedAt = at;
    delete rec.reopened;
    if (a.kind === 'exam') delete rec.lastFailAt;
  }
  return { history, exams: { ...s.exams, [a.moduleId]: rec } };
}
