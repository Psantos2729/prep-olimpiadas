import type { ProblemDef } from '@/content/types';
import type { Attempt, ExamRecord } from './progress';

/** Días entre repasos después de dominar un módulo; tras el último queda consolidado. */
export const REVIEW_DAYS = [3, 7, 21, 60];
export const REVIEW_MINUTES = 20;
const DAY = 86_400_000;

export interface ReviewState {
  stage: number; // repasos aprobados desde que se dominó (0–4)
  dueAt?: number; // ms; sin valor si está consolidado
  due: boolean;
}

/** Estado de repaso de un módulo dominado; null si no está dominado o fue reabierto. */
export function reviewState(moduleId: string, exam: ExamRecord | undefined, history: Attempt[], now = Date.now()): ReviewState | null {
  if (!exam?.passedAt || exam.reopened) return null;
  const since = exam.passedAt;
  const passed = history.filter((a) => a.kind === 'review' && a.moduleId === moduleId && a.passed && a.at > since);
  const stage = Math.min(passed.length, REVIEW_DAYS.length);
  if (stage === REVIEW_DAYS.length) return { stage, due: false };
  const from = Date.parse(stage ? passed[stage - 1].at : since);
  const dueAt = from + REVIEW_DAYS[stage] * DAY;
  return { stage, dueAt, due: now >= dueAt };
}

/** 1 demostración y 3 problemas de respuesta, al azar entre todos los del módulo (práctica y examen). */
export function pickReview(problems: ProblemDef[], random = Math.random): string[] {
  const shuffled = [...problems].sort(() => random() - 0.5);
  const proof = shuffled.filter((p) => p.kind === 'proof').slice(0, 1);
  const rest = shuffled.filter((p) => p.kind !== 'proof').slice(0, 3);
  return [...rest, ...proof].map((p) => p.id);
}
