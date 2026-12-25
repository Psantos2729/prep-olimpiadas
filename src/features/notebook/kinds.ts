import type { Note } from '@/state/progress';

/** `long`: texto con fórmulas (área grande + botón Fórmula). `url`: enlace opcional. `choice`: una de `options`. Lo demás, una línea. */
export interface Field { key: string; label: string; hint: string; type?: 'long' | 'url' | 'choice'; options?: string[] }

/** Tipos de error del cuaderno de errores: sirven para ver qué falla más seguido. */
export const MISTAKE_TYPES = [
  'Error de cuenta',
  'No vi la idea clave',
  'Leí mal el enunciado',
  'Hueco en la demostración',
  'Me faltó un caso',
  'Se me acabó el tiempo',
  'Otro',
];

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
      { key: 'mistakeType', label: 'Tipo de error', hint: 'Elige el que más se parezca', type: 'choice', options: MISTAKE_TYPES },
      { key: 'mistakes', label: 'Por qué me equivoqué', hint: '¿En qué paso fallé y por qué?', type: 'long' },
      { key: 'better', label: 'Cómo lo hubiera resuelto', hint: '¿Qué haré distinto la próxima vez?', type: 'long' },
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

/** Texto para comparar: sin mayúsculas ni tildes. */
export const fold = (s: string) => s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();
/** Busca en todos los campos. */
export const matches = (n: Note, q: string) => !q.trim() || fold(Object.values(n.fields).join(' ')).includes(fold(q.trim()));

/** Un problema entra al cuaderno de errores si lo fallaste (`failed`) o si ya anotaste un error. */
export const isMistake = (n: Note) => n.kind === 'problem' && !!(n.fields.failed || n.fields.mistakes || n.fields.mistakeType);
/** Fallado pero sin escribir por qué. */
export const mistakePending = (n: Note) => isMistake(n) && !n.fields.mistakes?.trim();
