import katex from 'katex';
import { marked } from 'marked';

/**
 * Markdown con fórmulas: $...$ en línea y $$...$$ en bloque.
 * Las fórmulas se sacan antes de marked (que rompería los _ y *) y se devuelven ya dibujadas.
 */
export function renderMarkdown(text: string, escapeHtml = false): string {
  const math: string[] = [];
  const keep = (tex: string, displayMode: boolean) => {
    math.push(katex.renderToString(tex, { displayMode, throwOnError: false }));
    return `@@MATH${math.length - 1}@@`;
  };
  const stashed = text
    .replace(/\$\$([\s\S]+?)\$\$/g, (_, tex: string) => keep(tex.trim(), true))
    .replace(/(^|[^\\])\$([^$\n]+?)\$/g, (_, pre: string, tex: string) => pre + keep(tex, false))
    .replace(/\\\$/g, '$');
  const safe = escapeHtml ? stashed.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;') : stashed;
  const html = marked.parse(safe, { async: false });
  return html.replace(/@@MATH(\d+)@@/g, (_, k: string) => math[Number(k)]);
}

/** Texto escrito por el alumno: se escapa su HTML (no viene de content/), las fórmulas se dibujan igual. */
export const renderUserText = (text: string) => renderMarkdown(text, true);
