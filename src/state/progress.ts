import { create } from 'zustand';
import { persist } from 'zustand/middleware';

/** Resultado de un problema de práctica. En demostraciones, `score` es la autoevaluación de 0 a 7. */
export interface ProblemResult {
  solved: boolean;
  score?: number;
  hintsUsed: number;
  attempts: number;
  seconds?: number; // lo que tardaste la última vez
  coldScore?: number; // nota de la corrección en frío (ya cuenta en `score`)
  at: string; // ISO
}

/** Examen en curso: sobrevive a recargar la página. */
export interface ExamRun {
  startedAt: string;
  problemIds: string[];
  answers: Record<string, string>; // numérico/opción: lo escrito; demostración: el texto
  scores?: Record<string, number>; // puntos (0–7) al calificar, al terminar el tiempo
  hints?: Record<string, number>; // nivel de ayuda abierto por problema (1–3); baja el tope, ver capScore
}

export interface ExamRecord {
  passedAt?: string;
  lastFailAt?: string;
  best: number; // mejor % obtenido
  run?: ExamRun;
  reopened?: boolean; // falló un repaso: hay que volver a presentar el examen (los módulos siguientes siguen abiertos)
}

/** Un examen o repaso terminado, para el historial y su revisión. */
export interface Attempt {
  kind: 'exam' | 'review';
  moduleId: string;
  at: string; // ISO; sirve también de id
  percent: number;
  passed: boolean;
  answers: Record<string, string>;
  scores: Record<string, number>; // en el orden en que salieron los problemas
  hints?: Record<string, number>; // nivel de ayuda que se abrió en cada problema
}

/** Entrada del cuaderno: un teorema, concepto o problema anotado por el alumno. Los campos dependen del tipo. */
export interface Note {
  id: string;
  kind: 'theorem' | 'concept' | 'problem';
  fields: Record<string, string>;
  at: string; // ISO, última edición
}

/** Nota que creías haber sacado en una demostración contra la que salió con la rúbrica. */
export interface Calibration {
  problemId: string;
  guess: number;
  score: number;
  at: string; // ISO
}

/** Demostración por volver a calificar en frío, a los 2 días. `text` vacío: la hiciste en papel. */
export interface ColdItem {
  problemId: string;
  text: string;
  score: number;
  at: string; // ISO
}

/** Simulacro terminado: 3 problemas del banco con tu nota de 0 a 7 en cada uno. */
export interface MockRecord {
  mode: string; // clave de MOCK_MODES
  ids: string[];
  scores: number[];
  minutes: number; // lo que usaste
  at: string; // ISO
}

export interface ProgressData {
  version: 4;
  lessonsRead: string[]; // lecciones completadas (las que tienen cierre, al aprobarlo)
  quizzesPassed: string[]; // lecciones cuyo cierre se aprobó
  quizRight: Record<string, number[]>; // cierres a medias: preguntas ya acertadas por lección (sin subir version)
  problems: Record<string, ProblemResult>;
  exams: Record<string, ExamRecord>;
  history: Attempt[];
  reviews: Record<string, ExamRun>; // repaso en curso por módulo
  notes: Note[];
  calibration: Calibration[]; // se agregó sin subir version: un respaldo viejo entra con la lista vacía
  cold: ColdItem[]; // igual, sin subir version
  mocks: MockRecord[]; // igual, sin subir version
  lastBackupAt?: string;
}

export const EMPTY: ProgressData = { version: 4, lessonsRead: [], quizzesPassed: [], quizRight: {}, problems: {}, exams: {}, history: [], reviews: {}, notes: [], calibration: [], cold: [], mocks: [] };

/** Versión 1 → 2: historial y repasos vacíos. 2 → 3: cuaderno vacío. 3 → 4: ningún cierre aprobado. */
export const migrate = (old: Record<string, unknown>): ProgressData => ({
  ...EMPTY, ...old, version: 4,
  quizzesPassed: (old.quizzesPassed as string[]) ?? [],
  quizRight: (old.quizRight as ProgressData['quizRight']) ?? {},
  history: (old.history as Attempt[]) ?? [],
  reviews: (old.reviews as ProgressData['reviews']) ?? {},
  notes: (old.notes as Note[]) ?? [],
  calibration: (old.calibration as Calibration[]) ?? [],
  cold: (old.cold as ColdItem[]) ?? [],
  mocks: (old.mocks as MockRecord[]) ?? [],
});

interface Actions {
  markLesson: (id: string) => void;
  answerQuiz: (id: string, question: number, total: number) => void; // guarda el acierto; con todos, completa la lección
  saveProblem: (id: string, r: Omit<ProblemResult, 'at' | 'attempts'>) => void;
  setExam: (moduleId: string, e: ExamRecord) => void;
  setReview: (moduleId: string, run: ExamRun | undefined) => void;
  addAttempt: (a: Attempt) => void;
  saveNote: (n: Note) => void; // crea o reemplaza por id
  deleteNote: (id: string) => void;
  addCalibration: (c: Omit<Calibration, 'at'>) => void;
  addCold: (c: Omit<ColdItem, 'at'>) => void; // reemplaza la pendiente del mismo problema
  regradeCold: (problemId: string, score: number, pass: number) => void; // la nota final es la más baja
  addMock: (m: MockRecord) => void;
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
      answerQuiz: (id, question, total) =>
        set((s) => {
          if (s.quizzesPassed.includes(id)) return s;
          const right = [...new Set([...(s.quizRight[id] ?? []), question])];
          if (right.length < total) return { quizRight: { ...s.quizRight, [id]: right } };
          const quizRight = { ...s.quizRight };
          delete quizRight[id];
          return {
            quizRight,
            quizzesPassed: [...s.quizzesPassed, id],
            lessonsRead: s.lessonsRead.includes(id) ? s.lessonsRead : [...s.lessonsRead, id],
          };
        }),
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
      setReview: (moduleId, run) =>
        set((s) => {
          const reviews = { ...s.reviews };
          if (run) reviews[moduleId] = run;
          else delete reviews[moduleId];
          return { reviews };
        }),
      addAttempt: (a) => set((s) => ({ history: [...s.history, a] })),
      saveNote: (n) => set((s) => ({ notes: [n, ...s.notes.filter((x) => x.id !== n.id)] })),
      deleteNote: (id) => set((s) => ({ notes: s.notes.filter((x) => x.id !== id) })),
      addCalibration: (c) => set((s) => ({ calibration: [...s.calibration, { ...c, at: now() }] })),
      addCold: (c) => set((s) => ({ cold: [...s.cold.filter((x) => x.problemId !== c.problemId), { ...c, at: now() }] })),
      regradeCold: (id, score, pass) =>
        set((s) => {
          const item = s.cold.find((x) => x.problemId === id), prev = s.problems[id];
          if (!item || !prev) return { cold: s.cold.filter((x) => x.problemId !== id) };
          const final = Math.min(item.score, score); // en frío sí puede bajar: es la idea
          const next: ProblemResult = { ...prev, score: final, coldScore: score, solved: final >= pass, at: now() };
          return { cold: s.cold.filter((x) => x.problemId !== id), problems: { ...s.problems, [id]: next } };
        }),
      addMock: (m) => set((s) => ({ mocks: [...s.mocks, m] })),
      markBackup: () => set({ lastBackupAt: now() }),
      replaceAll: (data) => set(data),
    }),
    { name: 'prep-olimpiadas', version: 4, migrate: (old) => migrate(old as Record<string, unknown>) },
  ),
);

// Otra pestaña guardó: cargar lo suyo, o el próximo guardado de esta lo borraría.
export function syncTabs() {
  window.addEventListener('storage', (e) => {
    if (e.key === useProgress.persist.getOptions().name && e.newValue) void useProgress.persist.rehydrate();
  });
}

/** Solo los datos (sin las funciones), para el respaldo. */
export function snapshot(s: ProgressData): ProgressData {
  const { version, lessonsRead, quizzesPassed, quizRight, problems, exams, history, reviews, notes, calibration, cold, mocks, lastBackupAt } = s;
  return { version, lessonsRead, quizzesPassed, quizRight, problems, exams, history, reviews, notes, calibration, cold, mocks, ...(lastBackupAt ? { lastBackupAt } : {}) };
}
