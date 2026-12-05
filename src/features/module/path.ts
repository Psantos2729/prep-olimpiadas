import type { LessonDef, ProblemDef } from '@/content/types';
import type { ModuleStatus } from '@/state/mastery';
import type { ProblemResult } from '@/state/progress';

export type StepState = 'done' | 'next' | 'open' | 'locked';

export interface Step {
  kind: 'lesson' | 'problem' | 'exam';
  id: string;
  state: StepState;
  challenge?: boolean;
}

/**
 * El camino del módulo: lecciones → problemas → examen. "next" es el primer paso sin hacer que cuenta
 * (los retos son opcionales). Si el módulo está cerrado, solo las lecciones se pueden leer.
 */
export function pathSteps(
  status: ModuleStatus,
  lessons: LessonDef[],
  practice: ProblemDef[],
  lessonsRead: string[],
  problems: Record<string, ProblemResult>,
): Step[] {
  const closed = status === 'locked';
  const steps: Step[] = [
    ...lessons.map((l): Step => ({ kind: 'lesson', id: l.id, state: lessonsRead.includes(l.id) ? 'done' : 'open' })),
    ...practice.map((p): Step => ({
      kind: 'problem', id: p.id, challenge: p.challenge,
      state: problems[p.id]?.solved ? 'done' : closed ? 'locked' : 'open',
    })),
    { kind: 'exam', id: 'exam', state: status === 'mastered' ? 'done' : closed ? 'locked' : 'open' },
  ];
  const next = steps.find((s) => s.state === 'open' && !s.challenge);
  if (next) next.state = 'next';
  return steps;
}
