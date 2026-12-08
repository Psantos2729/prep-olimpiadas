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
