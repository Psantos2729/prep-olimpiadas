import type { ModuleDef } from '@/content/types';
import type { ExamRecord } from './progress';

export const RETRY_WAIT_MS = 60 * 60 * 1000; // si repruebas, esperas 1 hora (como en Estudio-Labs)

export type ModuleStatus = 'locked' | 'open' | 'mastered';

export function moduleStatus(m: ModuleDef, exams: Record<string, ExamRecord>): ModuleStatus {
  if (exams[m.id]?.passedAt) return exams[m.id].reopened ? 'open' : 'mastered'; // reabierto por un repaso fallido
  return m.prerequisites.every((p) => exams[p]?.passedAt) ? 'open' : 'locked';
}

/** Milisegundos que faltan para volver a presentar; 0 si ya se puede. */
export function retryWaitMs(rec: ExamRecord | undefined, now = Date.now()): number {
  if (!rec?.lastFailAt || rec.passedAt) return 0;
  return Math.max(0, Date.parse(rec.lastFailAt) + RETRY_WAIT_MS - now);
}

/** Cada problema del examen vale 7 puntos, como en olimpiada. */
export const examPercent = (scores: number[]) =>
  scores.length ? Math.round((100 * scores.reduce((a, b) => a + b, 0)) / (7 * scores.length)) : 0;

/** Tope de puntos de un problema de examen o repaso según el nivel de ayuda abierto (0 = ninguno, 3 = solución). */
export const HINT_CAP = [7, 5, 3, 0];
export const capScore = (score: number, level = 0) => Math.min(score, HINT_CAP[Math.min(level, 3)]);
