import { expect, it } from 'vitest';
import { figures } from '@/content/figures';
import { getLesson, PROBLEMS } from '@/content/load';
import { THEOREMS } from '@/content/theorems';
import { isExamOnly } from '@/content/types';
import { renderMarkdown } from '@/lib/markdown';
import { EMPTY, type Note } from '@/state/progress';
import { finderAllowed, search, solvedProblems, theorems } from './find';

const names = (list: { title: string }[]) => list.map((f) => f.title);

it('cada teorema apunta a una lección y figuras que existen, y sus fórmulas compilan', () => {
  for (const t of THEOREMS) {
    expect(getLesson(t.lesson), t.name).toBeTruthy();
    for (const [, id] of t.says.matchAll(/\[\[([\w-]+)\]\]/g)) expect(figures[id], `${t.name}: ${id}`).toBeTruthy();
    const html = renderMarkdown(t.says);
    expect(html, t.name).not.toMatch(/katex-error|\$|\[\[/);
  }
});

it('solo cuentan como vistos los de lecciones hechas, la abierta y módulos dominados', () => {
  const none = theorems(EMPTY, '/');
  expect(none.seen).toEqual([]);
  expect(none.unseen).toHaveLength(THEOREMS.length);
  expect(names(theorems(EMPTY, '/leccion/M05-L01').seen)).toEqual(['Desigualdad de Jensen']);
  expect(names(theorems({ ...EMPTY, lessonsRead: ['M05-L02'] }, '/').seen)).toEqual(['Desigualdad de Schur']);
  expect(theorems({ ...EMPTY, exams: { M05: { best: 90, passedAt: 'x' } } }, '/').seen).toHaveLength(3);
});

it('los teoremas propios del cuaderno salen, y los de la lista llevan su apunte', () => {
  const note = (id: string, name: string): Note => ({ id, kind: 'theorem', fields: { name, use: 'sumas' }, at: 'x' });
  const { seen } = theorems({ ...EMPTY, lessonsRead: ['M05-L02'], notes: [note('abc', 'Mío'), note('theorem:Desigualdad de Schur', 'Desigualdad de Schur')] }, '/');
  expect(names(seen)).toEqual(['Mío', 'Desigualdad de Schur']);
  expect(seen[1].note?.fields.use).toBe('sumas');
});

it('de problemas solo salen los resueltos, el más reciente primero y sin el que está abierto', () => {
  const [a, b, c] = PROBLEMS.filter((p) => !isExamOnly(p)).map((p) => p.id);
  const r = (solved: boolean, at: string) => ({ solved, at, hintsUsed: 0, attempts: 1 });
  const s = { ...EMPTY, problems: { [a]: r(true, '2026-01-01'), [b]: r(false, '2026-01-03'), [c]: r(true, '2026-01-02') } };
  expect(solvedProblems(s, '/').map((f) => f.id)).toEqual([c, a]);
  expect(solvedProblems(s, `/problema/${c}`).map((f) => f.id)).toEqual([a]);
});

it('busca sin tildes, por palabras sueltas, y pone primero el título', () => {
  const { unseen } = theorems(EMPTY, '/');
  expect(names(search(unseen, 'teorema fermat'))[0]).toMatch(/Fermat/);
  expect(names(search(unseen, 'ciclico'))[0]).toBe('Criterio del cuadrilátero cíclico');
  expect(search(unseen, 'polinomios').length).toBeGreaterThan(5); // por el título del módulo
  expect(search(unseen, 'zzz')).toEqual([]);
  expect(search(unseen, '', 'M05')[0].tag).toBe('M05');
});

it('no aparece en examen, repaso ni simulacro', () => {
  expect(['/examen/M01', '/repaso/M01', '/simulacro'].some(finderAllowed)).toBe(false);
  expect(['/leccion/M01-L01', '/problema/M01-E01', '/repasos', '/banco'].every(finderAllowed)).toBe(true);
});
