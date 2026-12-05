import type { ProgressData } from './progress';

const isObj = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null && !Array.isArray(v);

/** Valida un respaldo importado. Lanza Error con un mensaje en español si no sirve. */
export function parseBackup(text: string): ProgressData {
  let data: unknown;
  try {
    data = JSON.parse(text);
  } catch {
    throw new Error('El archivo no es un JSON válido.');
  }
  if (!isObj(data) || data.version !== 1) throw new Error('No es un respaldo de esta app (versión 1).');
  const { lessonsRead, problems, exams, lastBackupAt } = data;
  if (!Array.isArray(lessonsRead) || !lessonsRead.every((x) => typeof x === 'string'))
    throw new Error('El respaldo tiene las lecciones dañadas.');
  if (!isObj(problems) || !Object.values(problems).every((p) => isObj(p) && typeof p.solved === 'boolean'))
    throw new Error('El respaldo tiene los problemas dañados.');
  if (!isObj(exams) || !Object.values(exams).every((e) => isObj(e) && typeof e.best === 'number'))
    throw new Error('El respaldo tiene los exámenes dañados.');
  return {
    version: 1,
    lessonsRead,
    problems: problems as ProgressData['problems'],
    exams: exams as ProgressData['exams'],
    ...(typeof lastBackupAt === 'string' ? { lastBackupAt } : {}),
  };
}

export const backupFileName = (d = new Date()) => `prep-olimpiadas-${d.toISOString().slice(0, 10)}.json`;

/** Días desde el último respaldo; null si nunca se hizo. */
export function daysSinceBackup(lastBackupAt: string | undefined, now = Date.now()): number | null {
  return lastBackupAt ? Math.floor((now - Date.parse(lastBackupAt)) / 86_400_000) : null;
}
