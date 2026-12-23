import katex from 'katex';
import { marked } from 'marked';
import { figures } from '@/content/figures';

/**
 * Markdown con fórmulas: $...$ en línea y $$...$$ en bloque.
 * `[[id]]` pone un diagrama de src/content/figures; varios seguidos quedan en la misma fila.
 * Las fórmulas se sacan antes de marked (que rompería los _ y *) y se devuelven ya dibujadas.
 */
export function renderMarkdown(text: string, escapeHtml = false): string {
  const drawn: string[] = [];
  const stash = (html: string) => `@@MATH${drawn.push(html) - 1}@@`;
  const keep = (tex: string, displayMode: boolean) => stash(katex.renderToString(tex, { displayMode, throwOnError: false }));
  const row = (marks: string) => stash(`<span class="figs">${marks.replace(/\[\[([\w-]+)\]\]/g, (_, id: string) => figures[id] ?? '')}</span>`);
  const stashed = text
    .replace(/\$\$([\s\S]+?)\$\$/g, (_, tex: string) => keep(tex.trim(), true))
    .replace(/(^|[^\\])\$([^$\n]+?)\$/g, (_, pre: string, tex: string) => pre + keep(tex, false))
    .replace(/\\\$/g, '$')
    .replace(/\[\[M\d\d-[\w-]+\]\](\s*\[\[M\d\d-[\w-]+\]\])*/g, row);
  const safe = escapeHtml ? stashed.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;') : stashed;
  const html = marked.parse(safe, { async: false });
  return html.replace(/@@MATH(\d+)@@/g, (_, k: string) => drawn[Number(k)]);
}

/** Texto escrito por el alumno: se escapa su HTML (no viene de content/), las fórmulas se dibujan igual. */
export const renderUserText = (text: string) => renderMarkdown(text, true);
