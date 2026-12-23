import { describe, expect, it } from 'vitest';
import { daysSinceBackup, parseBackup } from './backup';
import { EMPTY } from './progress';

describe('parseBackup', () => {
  it('acepta un respaldo exportado', () => {
    const data = { ...EMPTY, lessonsRead: ['M00-L01'], problems: { 'M00-E01': { solved: true, hintsUsed: 0, attempts: 1, at: 'x' } } };
    expect(parseBackup(JSON.stringify(data))).toEqual(data);
  });

  it('migra un respaldo de la versión 1', () => {
    const v1 = { version: 1, lessonsRead: ['M00-L01'], problems: {}, exams: {} };
    expect(parseBackup(JSON.stringify(v1))).toEqual({ ...EMPTY, lessonsRead: ['M00-L01'] });
  });

  it('conserva el cuaderno y migra la versión 2 con cuaderno vacío', () => {
    const note = { id: 'n1', kind: 'theorem' as const, fields: { name: 'Pitágoras' }, at: 'x' };
    expect(parseBackup(JSON.stringify({ ...EMPTY, notes: [note] })).notes).toEqual([note]);
    const v2 = { version: 2, lessonsRead: [], problems: {}, exams: {}, history: [], reviews: {} };
    expect(parseBackup(JSON.stringify(v2))).toEqual(EMPTY);
  });

  it.each([
    ['no JSON', 'hola'],
    ['otra versión', '{"version":5}'],
    ['cierres dañados', '{"version":4,"lessonsRead":[],"quizzesPassed":[1],"problems":{},"exams":{}}'],
    ['cierres a medias dañados', '{"version":4,"lessonsRead":[],"quizRight":{"a":1},"problems":{},"exams":{}}'],
    ['cuaderno dañado', '{"version":3,"lessonsRead":[],"problems":{},"exams":{},"notes":[{"id":"a","fields":{"x":1}}]}'],
    ['historial dañado', '{"version":2,"lessonsRead":[],"problems":{},"exams":{},"history":[{}]}'],
    ['lecciones dañadas', '{"version":1,"lessonsRead":[1],"problems":{},"exams":{}}'],
    ['problemas dañados', '{"version":1,"lessonsRead":[],"problems":{"a":{}},"exams":{}}'],
    ['exámenes dañados', '{"version":1,"lessonsRead":[],"problems":{},"exams":{"M00":{}}}'],
  ])('rechaza %s', (_, text) => expect(() => parseBackup(text)).toThrow());
});

it('daysSinceBackup', () => {
  expect(daysSinceBackup(undefined)).toBeNull();
  expect(daysSinceBackup('2026-12-01T00:00:00Z', Date.parse('2026-12-08T01:00:00Z'))).toBe(7);
});
