import type { RubricItem } from '@/content/types';
import { MISTAKE_TYPES } from '@/features/notebook/kinds';
import type { Calibration, Note } from '@/state/progress';

/** Una pregunta por tipo de error del cuaderno; "sí" quiere decir que ese error está en tu prueba. */
export const MISTAKE_CHECKS: Record<string, string> = {
  'Error de cuenta': '¿Hay alguna cuenta que no volviste a revisar?',
  'No vi la idea clave': '¿Usas una afirmación clave sin justificar por qué es cierta?',
  'Leí mal el enunciado': 'Al releer el enunciado, ¿probaste algo distinto o más débil de lo que pide?',
  'Hueco en la demostración': '¿Hay algún paso con «es claro» u «obviamente» que no justificaste?',
  'Me faltó un caso': '¿Quedó algún caso sin revisar (n pequeño, iguales, cero, negativos)?',
  'Se me acabó el tiempo': '¿Dejaste alguna parte sin terminar o solo esbozada?',
};
const DEFAULT_CHECKS = ['Hueco en la demostración', 'Me faltó un caso', 'Leí mal el enunciado'];

/** Los 3 tipos de error que más se repiten en tu cuaderno (completando con los más comunes si hay pocos). */
export function pickChecks(notes: Note[]): string[] {
  const count = new Map<string, number>();
  for (const n of notes) {
    const t = n.fields.mistakeType;
    if (t && t in MISTAKE_CHECKS) count.set(t, (count.get(t) ?? 0) + 1);
  }
  const mine = [...count].sort((a, b) => b[1] - a[1] || MISTAKE_TYPES.indexOf(a[0]) - MISTAKE_TYPES.indexOf(b[0])).map(([t]) => t);
  return [...new Set([...mine, ...DEFAULT_CHECKS])].slice(0, 3);
}

/** Nivel de cada criterio: 0 nada, 1 a medias, 2 completo. A medias vale la mitad (hacia abajo). */
export type Level = 0 | 1 | 2;
export const levelPoints = (r: RubricItem, l: Level) => (l === 2 ? r.points : l === 1 ? Math.floor(r.points / 2) : 0);

/** Nota final: puntos de la rúbrica menos 1 por cada error admitido, sin bajar de 0. */
export const finalScore = (rubric: RubricItem[], levels: Level[], admitted: number) =>
  Math.max(0, rubric.reduce((a, r, k) => a + levelPoints(r, levels[k] ?? 0), 0) - admitted);

/** Cuánto te pones de más (positivo) o de menos, en promedio, en tus últimas 10 notas. null si hay menos de 3. */
export function bias(list: Calibration[]): number | null {
  const last = list.slice(-10);
  return last.length < 3 ? null : last.reduce((a, c) => a + c.guess - c.score, 0) / last.length;
}

/** Sesgo del módulo si hay datos; si no, el de todas tus notas. */
export const biasFor = (all: Calibration[], moduleId: string) =>
  bias(all.filter((c) => c.problemId.startsWith(moduleId))) ?? bias(all);

export const fmtBias = (b: number) => `${b > 0 ? '+' : ''}${b.toFixed(1).replace('.', ',')}`;
