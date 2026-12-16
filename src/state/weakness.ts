import { problemsOf } from '@/content/load';
import { isExamOnly, type ModuleDef, type ProblemDef } from '@/content/types';
import { bias } from '@/features/problem/grading';
import type { ProgressData } from './progress';

export interface Weakness {
  module: ModuleDef;
  score: number; // más alto = más flojo
  reasons: string[];
  picks: ProblemDef[]; // hasta 3 problemas para practicar hoy
}

type Data = Pick<ProgressData, 'problems' | 'exams' | 'calibration'>;

/**
 * Qué tan flojo vas en cada módulo que ya tocaste, de lo más flojo a lo menos. Por problema intentado suma:
 * 2 si no lo resolviste, 0,5 por pista y 0,5 por intento de más (hasta 2). Se promedia y se suman el sesgo de
 * calibración (si te pones de más) y lo que te faltó para el 100 % en tu mejor examen (100 % → 0, 0 % → 4).
 */
export function weaknesses(mods: ModuleDef[], d: Data): Weakness[] {
  return mods.flatMap((module) => {
    const list = problemsOf(module.id).filter((p) => !isExamOnly(p));
    const tried = list.filter((p) => d.problems[p.id]);
    const exam = d.exams[module.id];
    if (!tried.length && !exam) return [];
    const cost = (p: ProblemDef) => {
      const r = d.problems[p.id];
      return (r.solved ? 0 : 2) + 0.5 * r.hintsUsed + 0.5 * Math.min(4, r.attempts - 1);
    };
    const failed = tried.filter((p) => !d.problems[p.id].solved).length;
    const hints = tried.reduce((a, p) => a + d.problems[p.id].hintsUsed, 0);
    const b = bias(d.calibration.filter((c) => c.problemId.startsWith(module.id))) ?? 0;
    const examGap = exam ? (100 - exam.best) / 25 : 0;
    const score = (tried.length ? tried.reduce((a, p) => a + cost(p), 0) / tried.length : 0) + Math.max(0, b) + examGap;

    const reasons = [
      failed && `${failed} sin resolver`,
      hints && `${hints} ${hints === 1 ? 'pista' : 'pistas'}`,
      b >= 0.5 && `te pones +${b.toFixed(1).replace('.', ',')} de más`,
      exam && exam.best < 100 && `mejor examen ${exam.best} %`,
    ].filter((x): x is string => !!x);
    // Primero los que fallaste, luego los que nunca intentaste, luego los que te costaron más pistas.
    const rank = (p: ProblemDef) => { const r = d.problems[p.id]; return !r ? 1 : !r.solved ? 0 : 2 + 1 / (1 + r.hintsUsed); };
    const picks = [...list].filter((p) => !d.problems[p.id]?.solved || d.problems[p.id].hintsUsed > 0)
      .sort((x, y) => rank(x) - rank(y)).slice(0, 3);
    return [{ module, score, reasons, picks }];
  }).sort((a, b) => b.score - a.score);
}
