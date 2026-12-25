import { BANK, TOPICS } from '@/content/bank';
import { getModule, getProblem } from '@/content/load';
import { THEOREMS } from '@/content/theorems';
import { boardForPath, boardTarget } from '@/features/board/target';
import { BLANKS, problemNoteId } from '@/features/notebook/blanks';
import { fold } from '@/features/notebook/kinds';
import type { Note, ProgressData } from '@/state/progress';

/** Un resultado del buscador: teorema o problema resuelto. */
export interface Found {
  id: string;
  title: string;
  tag: string; // 'M05', 'Banco'…
  text: string; // enunciado, en markdown
  topic?: string; // título del módulo o tema del banco: también se busca ahí
  mine?: boolean; // teorema escrito por el alumno en su cuaderno: su HTML se escapa
  path: string;
  solution?: string;
  note?: Note; // lo que el alumno anotó de él en el cuaderno
}

type Seen = Pick<ProgressData, 'lessonsRead' | 'quizRight' | 'exams' | 'notes' | 'problems'>;

/** En examen, repaso y simulacro no hay buscador: son sin ayuda. */
export const finderAllowed = (path: string) => !/^\/(examen|repaso|simulacro)(\/|$)/.test(path);

/** Teoremas separados en vistos y no vistos. Visto: completaste o empezaste el cierre de su lección, dominaste su módulo o la estás leyendo. */
export function theorems(s: Seen, path: string): { seen: Found[]; unseen: Found[] } {
  const current = boardForPath(path);
  const isSeen = (lesson: string) =>
    lesson === current || s.lessonsRead.includes(lesson) || !!s.quizRight[lesson]?.length || !!s.exams[lesson.slice(0, 3)]?.passedAt;
  const noteOf = new Map(s.notes.map((n) => [n.id, n]));
  const seen: Found[] = [], unseen: Found[] = [];
  for (const t of THEOREMS) {
    const id = `theorem:${t.name}`;
    const found = { id, title: t.name, tag: t.lesson.slice(0, 3), text: t.says, topic: getModule(t.lesson.slice(0, 3))?.title, path: `/leccion/${t.lesson}`, note: noteOf.get(id) };
    (isSeen(t.lesson) ? seen : unseen).push(found);
  }
  const known = new Set(BLANKS.theorem.map((b) => b.id));
  const own = s.notes.filter((n) => n.kind === 'theorem' && !known.has(n.id)).map((n): Found => ({
    id: n.id, title: n.fields.name ?? '', tag: 'tuyo', text: n.fields.statement ?? '', mine: true, note: n,
    path: `/cuaderno?editar=${encodeURIComponent(n.id)}`,
  }));
  return { seen: [...own, ...seen], unseen };
}

/** Problemas ya resueltos, el más reciente primero. Sale el que tienes abierto, para no mostrarte su solución si lo repites. */
export function solvedProblems(s: Seen, path: string): Found[] {
  const current = boardForPath(path);
  return Object.entries(s.problems)
    .filter(([id, r]) => r.solved && id !== current)
    .sort(([, a], [, b]) => b.at.localeCompare(a.at))
    .flatMap(([id]) => {
      const t = boardTarget(id);
      if (!t.statement) return []; // ya no existe en content/
      const bank = BANK.find((b) => b.id === id);
      return [{
        id, title: t.title, tag: t.kind.replace('Problema · ', ''), text: t.statement, path: t.path,
        topic: bank ? TOPICS[bank.topic] : getModule(id.slice(0, 3))?.title,
        solution: getProblem(id)?.solution ?? bank?.solution,
        note: s.notes.find((n) => n.id === problemNoteId(id)),
      }];
    });
}

/** Los que contienen todas las palabras, en cualquier orden. Primero los que las tienen en el título y luego los del módulo actual. */
export function search(list: Found[], q: string, module = ''): Found[] {
  const words = fold(q).split(/\s+/).filter(Boolean);
  const has = (text: string) => words.every((w) => fold(text).includes(w));
  const rank = (f: Found) => (has(f.title) ? 0 : 2) + (module && f.tag.startsWith(module) ? 0 : 1);
  return list
    .filter((f) => has(`${f.title} ${f.tag} ${f.topic ?? ''} ${f.text} ${Object.values(f.note?.fields ?? {}).join(' ')}`))
    .sort((a, b) => rank(a) - rank(b));
}
