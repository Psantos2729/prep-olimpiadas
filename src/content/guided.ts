import type { QuizQuestion } from './types';

/** Un paso de una resolución guiada: pregunta numérica u opción (como las de cierre), pista al fallar. */
export interface GuidedStep extends Pick<QuizQuestion, 'q' | 'options' | 'answer' | 'why'> {
  hint: string; // se muestra al fallar
}

export interface GuidedProblem {
  id: string; // GNN
  title: string;
  topic: string;
  source: string;
  statement: string;
  steps: GuidedStep[];
  lesson: string; // "> **Qué aprender:** …", al terminar
}

const files = import.meta.glob<GuidedProblem>('../../content/guiadas/*.json', { eager: true, import: 'default' });

export const GUIDED: GuidedProblem[] = Object.values(files).sort((a, b) => a.id.localeCompare(b.id));
