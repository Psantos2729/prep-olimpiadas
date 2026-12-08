import type { Note } from '@/state/progress';

/** `long`: texto con fórmulas (área grande + botón Fórmula). `url`: enlace opcional. Lo demás, una línea. */
export interface Field { key: string; label: string; hint: string; type?: 'long' | 'url' }

export const KINDS: Record<Note['kind'], { label: string; one: string; fields: Field[] }> = {
  theorem: {
    label: 'Teoremas', one: 'teorema',
    fields: [
      { key: 'name', label: 'Nombre', hint: 'Ej. Teorema de Pitágoras' },
      { key: 'statement', label: 'Concepto', hint: 'Qué dice el teorema', type: 'long' },
      { key: 'use', label: 'Aplicabilidad', hint: 'Cuándo y para qué se usa', type: 'long' },
      { key: 'example', label: 'Ejemplo', hint: 'Un caso resuelto', type: 'long' },
      { key: 'image', label: 'Imagen', hint: 'Opcional: enlace a una imagen', type: 'url' },
    ],
  },
  concept: {
    label: 'Conceptos', one: 'concepto',
    fields: [
      { key: 'name', label: 'Nombre', hint: 'Ej. Diferencia de cuadrados' },
      { key: 'explanation', label: 'Explicación', hint: 'Qué es y cuándo sirve', type: 'long' },
      { key: 'example', label: 'Ejemplo', hint: 'Ej. $99^2 - 1 = (99-1)(99+1) = 9800$', type: 'long' },
      { key: 'link', label: 'Enlace', hint: 'Opcional: un video o artículo', type: 'url' },
    ],
  },
  problem: {
    label: 'Problemas', one: 'problema',
    fields: [
      { key: 'name', label: 'Título', hint: 'Ej. OMCC 2024, problema 3' },
      { key: 'statement', label: 'Enunciado', hint: 'El problema tal como venía', type: 'long' },
      { key: 'tried', label: 'Lo que intenté', hint: 'Mi solución o hasta dónde llegué', type: 'long' },
      { key: 'solution', label: 'Solución real', hint: 'La solución correcta', type: 'long' },
      { key: 'mistakes', label: 'Errores que cometí', hint: '¿Qué errores cometí?', type: 'long' },
      { key: 'better', label: 'Cómo lo hubiera resuelto', hint: '¿Cómo lo hubiera resuelto?', type: 'long' },
    ],
  },
};

/** Envuelve la selección en $…$ (o deja $ $ vacío) y devuelve dónde queda el cursor: dentro de la fórmula. */
export function withFormula(text: string, start: number, end: number): { text: string; cursor: number } {
  const sel = text.slice(start, end);
  return { text: `${text.slice(0, start)}$${sel}$${text.slice(end)}`, cursor: start + 1 + sel.length };
}

/** Solo enlaces http(s): lo escrito se usa como href o src. */
export const safeUrl = (u = '') => (/^https?:\/\//i.test(u.trim()) ? u.trim() : '');

/** Busca en todos los campos, sin distinguir mayúsculas ni tildes. */
const fold = (s: string) => s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();
export const matches = (n: Note, q: string) => !q.trim() || fold(Object.values(n.fields).join(' ')).includes(fold(q.trim()));
