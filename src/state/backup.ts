import { migrate, type ProgressData } from './progress';

const isObj = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null && !Array.isArray(v);

/** Valida un respaldo importado. Lanza Error con un mensaje en español si no sirve. */
export function parseBackup(text: string): ProgressData {
  let data: unknown;
  try {
    data = JSON.parse(text);
  } catch {
    throw new Error('El archivo no es un JSON válido.');
  }
  if (!isObj(data) || (data.version !== 1 && data.version !== 2)) throw new Error('No es un respaldo de esta app.');
  const { lessonsRead, problems, exams, history = [], reviews = {}, lastBackupAt } = data;
  if (!Array.isArray(lessonsRead) || !lessonsRead.every((x) => typeof x === 'string'))
    throw new Error('El respaldo tiene las lecciones dañadas.');
  if (!isObj(problems) || !Object.values(problems).every((p) => isObj(p) && typeof p.solved === 'boolean'))
    throw new Error('El respaldo tiene los problemas dañados.');
  if (!isObj(exams) || !Object.values(exams).every((e) => isObj(e) && typeof e.best === 'number'))
    throw new Error('El respaldo tiene los exámenes dañados.');
  if (!Array.isArray(history) || !history.every((a) => isObj(a) && typeof a.moduleId === 'string' && isObj(a.scores)))
    throw new Error('El respaldo tiene el historial dañado.');
  if (!isObj(reviews)) throw new Error('El respaldo tiene los repasos dañados.');
  return migrate({ lessonsRead, problems, exams, history, reviews, ...(typeof lastBackupAt === 'string' ? { lastBackupAt } : {}) });
}

export const backupFileName = (d = new Date()) => `prep-olimpiadas-${d.toISOString().slice(0, 10)}.json`;

/** Días desde el último respaldo; null si nunca se hizo. */
export function daysSinceBackup(lastBackupAt: string | undefined, now = Date.now()): number | null {
  return lastBackupAt ? Math.floor((now - Date.parse(lastBackupAt)) / 86_400_000) : null;
}
