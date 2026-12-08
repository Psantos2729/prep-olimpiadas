import type { ProblemDef } from '@/content/types';
import { getProblem } from '@/content/load';
import { useProgress, type Note } from '@/state/progress';
import LIST from '../../../content/cuaderno.json';

/** Un título por llenar: los teoremas y conceptos que enseñan los módulos (content/cuaderno.json). */
export interface Blank { id: string; kind: Note['kind']; name: string; module: string }

// El id sale del nombre: si cambias un nombre en cuaderno.json, la entrada ya llenada queda como propia.
const build = (kind: 'theorem' | 'concept'): Blank[] =>
  Object.entries(LIST[kind]).flatMap(([module, names]) => names.map((name) => ({ id: `${kind}:${name}`, kind, name, module })));

export const BLANKS: Record<Note['kind'], Blank[]> = { theorem: build('theorem'), concept: build('concept'), problem: [] };

export const blankNote = (b: Blank): Note => ({ id: b.id, kind: b.kind, fields: { name: b.name }, at: '' });

export const problemNoteId = (problemId: string) => `problem:${problemId}`;

/** Entrada del cuaderno para un problema recién terminado: título, enunciado, solución y, si la hay, tu respuesta. */
export const problemNote = (p: ProblemDef, tried = ''): Note => ({
  id: problemNoteId(p.id),
  kind: 'problem',
  fields: { name: `${p.title} (${p.source})`, statement: p.statement, solution: p.solution, ...(tried.trim() ? { tried } : {}) },
  at: new Date().toISOString(),
});

/** Al terminar práctica, examen o repaso, cada problema entra solo al cuaderno. Si ya estaba, no se pisa lo anotado. */
export function logProblems(ids: string[], answers: Record<string, string> = {}) {
  const { notes, saveNote } = useProgress.getState();
  for (const id of ids) {
    const p = getProblem(id);
    if (!p || notes.some((n) => n.id === problemNoteId(id))) continue;
    const a = answers[id] ?? ''; // en opción múltiple se guarda el índice
    saveNote(problemNote(p, p.kind === 'choice' && a ? `Elegí: ${p.options[Number(a)] ?? a}` : a));
  }
}
