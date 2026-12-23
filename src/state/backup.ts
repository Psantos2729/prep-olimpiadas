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
  if (!isObj(data) || ![1, 2, 3, 4].includes(data.version as number)) throw new Error('No es un respaldo de esta app.');
  const { lessonsRead, quizzesPassed = [], quizRight = {}, problems, exams, history = [], reviews = {}, notes = [], calibration = [], cold = [], mocks = [], lastBackupAt } = data;
  if (!Array.isArray(lessonsRead) || !lessonsRead.every((x) => typeof x === 'string'))
    throw new Error('El respaldo tiene las lecciones dañadas.');
  if (!Array.isArray(quizzesPassed) || !quizzesPassed.every((x) => typeof x === 'string'))
    throw new Error('El respaldo tiene los cierres dañados.');
  if (!isObj(quizRight) || !Object.values(quizRight).every((r) => Array.isArray(r) && r.every((x) => typeof x === 'number')))
    throw new Error('El respaldo tiene los cierres a medias dañados.');
  if (!isObj(problems) || !Object.values(problems).every((p) => isObj(p) && typeof p.solved === 'boolean'))
    throw new Error('El respaldo tiene los problemas dañados.');
  if (!isObj(exams) || !Object.values(exams).every((e) => isObj(e) && typeof e.best === 'number'))
    throw new Error('El respaldo tiene los exámenes dañados.');
  if (!Array.isArray(history) || !history.every((a) => isObj(a) && typeof a.moduleId === 'string' && isObj(a.scores)))
    throw new Error('El respaldo tiene el historial dañado.');
  if (!isObj(reviews)) throw new Error('El respaldo tiene los repasos dañados.');
  if (!Array.isArray(notes) || !notes.every((n) => isObj(n) && typeof n.id === 'string' && isObj(n.fields)
    && Object.values(n.fields).every((v) => typeof v === 'string')))
    throw new Error('El respaldo tiene el cuaderno dañado.');
  if (!Array.isArray(calibration) || !calibration.every((c) => isObj(c) && typeof c.problemId === 'string'
    && typeof c.guess === 'number' && typeof c.score === 'number'))
    throw new Error('El respaldo tiene la calibración dañada.');
  if (!Array.isArray(cold) || !cold.every((c) => isObj(c) && typeof c.problemId === 'string' && typeof c.text === 'string'
    && typeof c.score === 'number' && typeof c.at === 'string'))
    throw new Error('El respaldo tiene la corrección en frío dañada.');
  if (!Array.isArray(mocks) || !mocks.every((m) => isObj(m) && Array.isArray(m.ids) && Array.isArray(m.scores)
    && typeof m.at === 'string'))
    throw new Error('El respaldo tiene los simulacros dañados.');
  return migrate({ lessonsRead, quizzesPassed, quizRight, problems, exams, history, reviews, notes, calibration, cold, mocks, ...(typeof lastBackupAt === 'string' ? { lastBackupAt } : {}) });
}

export const backupFileName = (d = new Date()) => `prep-olimpiadas-${d.toISOString().slice(0, 10)}.json`;

/** Días desde el último respaldo; null si nunca se hizo. */
export function daysSinceBackup(lastBackupAt: string | undefined, now = Date.now()): number | null {
  return lastBackupAt ? Math.floor((now - Date.parse(lastBackupAt)) / 86_400_000) : null;
}
