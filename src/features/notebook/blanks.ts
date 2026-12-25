import type { ProblemDef } from '@/content/types';
import { COMPETITIONS, type BankProblem } from '@/content/bank';
import { getProblem } from '@/content/load';
import { THEOREMS } from '@/content/theorems';
import { useProgress, type Note } from '@/state/progress';
import LIST from '../../../content/cuaderno.json';

/** Un título por llenar: los teoremas (content/teoremas.json) y conceptos (content/cuaderno.json) que enseñan los módulos. */
export interface Blank { id: string; kind: Note['kind']; name: string; module: string }

// El id sale del nombre: si cambias un nombre en esos archivos, la entrada ya llenada queda como propia.
const blank = (kind: 'theorem' | 'concept', name: string, module: string): Blank => ({ id: `${kind}:${name}`, kind, name, module });

export const BLANKS: Record<Note['kind'], Blank[]> = {
  theorem: THEOREMS.map((t) => blank('theorem', t.name, t.lesson.slice(0, 3))),
  concept: Object.entries(LIST.concept).flatMap(([module, names]) => names.map((name) => blank('concept', name, module))),
  problem: [],
};

export const blankNote = (b: Blank): Note => ({ id: b.id, kind: b.kind, fields: { name: b.name }, at: '' });

export const problemNoteId = (problemId: string) => `problem:${problemId}`;

/** Entrada del cuaderno para un problema recién terminado: título, enunciado, solución y, si la hay, tu respuesta. */
export const problemNote = (p: ProblemDef, tried = ''): Note => ({
  id: problemNoteId(p.id),
  kind: 'problem',
  fields: { name: `${p.title} (${p.source})`, statement: p.statement, solution: p.solution, ...(tried.trim() ? { tried } : {}) },
  at: new Date().toISOString(),
});

/** Entrada del cuaderno para un problema del banco (su solución, si la tiene). */
export const bankNote = (p: BankProblem): Note => ({
  id: problemNoteId(p.id),
  kind: 'problem',
  fields: { name: `${COMPETITIONS[p.competition] ?? p.competition} ${p.year}, problema ${p.number}`, statement: p.statement, ...(p.solution ? { solution: p.solution } : {}) },
  at: new Date().toISOString(),
});

/** Marca el problema como fallado (entra al cuaderno de errores). Crea la entrada con `fresh` si no existe; no pisa lo anotado. */
export function markFailed(fresh: Note) {
  const { notes, saveNote } = useProgress.getState();
  const old = notes.find((n) => n.id === fresh.id);
  if (old?.fields.failed) return;
  saveNote(old ? { ...old, fields: { ...old.fields, failed: 'sí' } } : { ...fresh, fields: { ...fresh.fields, failed: 'sí' } });
}

/**
 * Al terminar práctica, examen o repaso, cada problema entra solo al cuaderno. Si ya estaba, no se pisa lo anotado.
 * Con `scores`, los que no sacaron 7 quedan marcados como fallados.
 */
export function logProblems(ids: string[], answers: Record<string, string> = {}, scores?: Record<string, number>) {
  for (const id of ids) {
    const p = getProblem(id);
    if (!p) continue;
    const a = answers[id] ?? ''; // en opción múltiple se guarda el índice
    const note = problemNote(p, p.kind === 'choice' && a ? `Elegí: ${p.options[Number(a)] ?? a}` : a);
    const { notes, saveNote } = useProgress.getState();
    if (scores && (scores[id] ?? 0) < 7) markFailed(note);
    else if (!notes.some((n) => n.id === note.id)) saveNote(note);
  }
}
