import { expect, it } from 'vitest';
import { MODULES } from '@/content/load';
import { BLANKS } from './blanks';

it('la lista del cuaderno usa módulos que existen y no repite títulos', () => {
  const ids = new Set(MODULES.map((m) => m.id));
  for (const kind of ['theorem', 'concept'] as const) {
    expect(BLANKS[kind].length).toBeGreaterThan(40);
    expect(BLANKS[kind].every((b) => ids.has(b.module))).toBe(true);
    expect(new Set(BLANKS[kind].map((b) => b.id)).size).toBe(BLANKS[kind].length);
  }
});

it('logProblems guarda tu respuesta y no pisa lo ya anotado', async () => {
  const { useProgress } = await import('@/state/progress');
  const { PROBLEMS } = await import('@/content/load');
  const { logProblems, problemNoteId } = await import('./blanks');
  const choice = PROBLEMS.find((p) => p.kind === 'choice')!;
  const proof = PROBLEMS.find((p) => p.kind === 'proof')!;
  logProblems([choice.id, proof.id], { [choice.id]: '0', [proof.id]: 'Mi prueba' });
  const get = (id: string) => useProgress.getState().notes.find((n) => n.id === problemNoteId(id))!;
  expect(get(choice.id).fields.tried).toBe(`Elegí: ${choice.options[0]}`);
  expect(get(proof.id).fields.tried).toBe('Mi prueba');
  logProblems([proof.id], { [proof.id]: 'otra' });
  expect(get(proof.id).fields.tried).toBe('Mi prueba');
});

it('con notas, lo que no sacó 7 queda fallado sin borrar lo anotado', async () => {
  const { useProgress } = await import('@/state/progress');
  const { PROBLEMS } = await import('@/content/load');
  const { logProblems, problemNoteId } = await import('./blanks');
  const { isMistake, mistakePending } = await import('./kinds');
  const [a, b] = PROBLEMS.filter((p) => p.kind === 'numeric').slice(-2);
  logProblems([a.id, b.id], {}, { [a.id]: 7, [b.id]: 3 });
  const get = (id: string) => useProgress.getState().notes.find((n) => n.id === problemNoteId(id))!;
  expect(isMistake(get(a.id))).toBe(false);
  expect(mistakePending(get(b.id))).toBe(true);
  const n = get(b.id);
  useProgress.getState().saveNote({ ...n, fields: { ...n.fields, failed: '', mistakes: 'Sumé mal' } });
  logProblems([b.id], {}, { [b.id]: 0 });
  expect(get(b.id).fields.mistakes).toBe('Sumé mal');
  expect(mistakePending(get(b.id))).toBe(false);
});
