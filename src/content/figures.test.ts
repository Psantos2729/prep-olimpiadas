import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { renderMarkdown } from '@/lib/markdown';
import { figures } from './figures';

const lessons = readdirSync('content', { recursive: true, encoding: 'utf8' }).filter((f) => f.endsWith('.md'));
const used = lessons.flatMap((f) => [...readFileSync(join('content', f), 'utf8').matchAll(/\[\[([^\]]+)\]\]/g)].map((m) => ({ f, id: m[1] })));

describe('diagramas de las lecciones', () => {
  it('todo [[id]] tiene su diagrama', () => {
    expect(used.length).toBeGreaterThan(0);
    expect(used.filter(({ id }) => !(id in figures))).toEqual([]);
  });
  it('todo diagrama se usa y se dibuja con números', () => {
    const ids = new Set(used.map((u) => u.id));
    expect(Object.keys(figures).filter((id) => !ids.has(id))).toEqual([]);
    expect(Object.keys(figures).filter((id) => /NaN|undefined|Infinity/.test(figures[id]))).toEqual([]);
  });
  it('los marcadores se vuelven dibujos y ninguno queda escrito', () => {
    for (const f of lessons) expect(renderMarkdown(readFileSync(join('content', f), 'utf8')), f).not.toContain('[[M');
  });
});
