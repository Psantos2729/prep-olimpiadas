import type { ProblemDef } from '@/content/types';
import type { Note } from '@/state/progress';
import LIST from '../../../content/cuaderno.json';

/** Un título por llenar: los teoremas y conceptos que enseñan los módulos (content/cuaderno.json). */
export interface Blank { id: string; kind: Note['kind']; name: string; module: string }

// El id sale del nombre: si cambias un nombre en cuaderno.json, la entrada ya llenada queda como propia.
const build = (kind: 'theorem' | 'concept'): Blank[] =>
  Object.entries(LIST[kind]).flatMap(([module, names]) => names.map((name) => ({ id: `${kind}:${name}`, kind, name, module })));

export const BLANKS: Record<Note['kind'], Blank[]> = { theorem: build('theorem'), concept: build('concept'), problem: [] };

export const blankNote = (b: Blank): Note => ({ id: b.id, kind: b.kind, fields: { name: b.name }, at: '' });

/** Entrada del cuaderno para un problema recién terminado: título, enunciado y solución; lo demás lo llena el alumno. */
export const problemNote = (p: ProblemDef): Note => ({
  id: `problem:${p.id}`,
  kind: 'problem',
  fields: { name: `${p.title} (${p.source})`, statement: p.statement, solution: p.solution },
  at: new Date().toISOString(),
});
