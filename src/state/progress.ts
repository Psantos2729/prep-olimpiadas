import { create } from 'zustand';
import { persist } from 'zustand/middleware';

/** Resultado de un problema de práctica. En demostraciones, `score` es la autoevaluación de 0 a 7. */
export interface ProblemResult {
  solved: boolean;
  score?: number;
  hintsUsed: number;
  attempts: number;
  at: string; // ISO
}

/** Examen en curso: sobrevive a recargar la página. */
export interface ExamRun {
  startedAt: string;
  problemIds: string[];
  answers: Record<string, string>; // numérico/opción: lo escrito; demostración: el texto
  scores?: Record<string, number>; // puntos (0–7) al calificar, al terminar el tiempo
}

export interface ExamRecord {
  passedAt?: string;
  lastFailAt?: string;
  best: number; // mejor % obtenido
  run?: ExamRun;
}

export interface ProgressData {
  version: 1;
  lessonsRead: string[];
  problems: Record<string, ProblemResult>;
  exams: Record<string, ExamRecord>;
  lastBackupAt?: string;
}

export const EMPTY: ProgressData = { version: 1, lessonsRead: [], problems: {}, exams: {} };

interface Actions {
  markLesson: (id: string) => void;
  saveProblem: (id: string, r: Omit<ProblemResult, 'at' | 'attempts'>) => void;
  setExam: (moduleId: string, e: ExamRecord) => void;
  markBackup: () => void;
  replaceAll: (data: ProgressData) => void;
}

const now = () => new Date().toISOString();

// shortcut: todo el avance en un solo objeto de localStorage; si crece mucho (>1 MB), pasar a IndexedDB.
export const useProgress = create<ProgressData & Actions>()(
  persist(
    (set) => ({
      ...EMPTY,
      markLesson: (id) => set((s) => (s.lessonsRead.includes(id) ? s : { lessonsRead: [...s.lessonsRead, id] })),
      saveProblem: (id, r) =>
        set((s) => {
          const prev = s.problems[id];
          // Un problema resuelto no se "desresuelve" ni baja su mejor nota.
          const solved = r.solved || !!prev?.solved;
          const score = Math.max(r.score ?? -1, prev?.score ?? -1);
          const next: ProblemResult = { ...r, solved, attempts: (prev?.attempts ?? 0) + 1, at: now() };
          if (score >= 0) next.score = score;
          return { problems: { ...s.problems, [id]: next } };
        }),
      setExam: (moduleId, e) => set((s) => ({ exams: { ...s.exams, [moduleId]: e } })),
      markBackup: () => set({ lastBackupAt: now() }),
      replaceAll: (data) => set(data),
    }),
    { name: 'prep-olimpiadas', version: 1 },
  ),
);

/** Solo los datos (sin las funciones), para el respaldo. */
export function snapshot(s: ProgressData): ProgressData {
  const { version, lessonsRead, problems, exams, lastBackupAt } = s;
  return { version, lessonsRead, problems, exams, ...(lastBackupAt ? { lastBackupAt } : {}) };
}
