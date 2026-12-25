import LIST from '../../content/teoremas.json';

/** Teorema de una lección: `says` es su enunciado corto, en markdown con $fórmulas$ y [[figuras]]. */
export interface Theorem { name: string; lesson: string; says: string }

export const THEOREMS: Theorem[] = LIST;
