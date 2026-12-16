import { lazy, Suspense, type ComponentType } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { Layout } from './Layout';
import { HomePage } from '@/features/home/HomePage';

/** Cada página baja en su propio archivo al abrirla. */
const page = <K extends string>(load: () => Promise<Record<K, ComponentType>>, name: K) =>
  lazy(() => load().then((m) => ({ default: m[name] })));

const BoardPage = page(() => import('@/features/board/BoardPage'), 'BoardPage');
const BoardsPage = page(() => import('@/features/board/BoardsPage'), 'BoardsPage');
const MockPage = page(() => import('@/features/mock/MockPage'), 'MockPage');
const ModulePage = page(() => import('@/features/module/ModulePage'), 'ModulePage');
const LessonPage = page(() => import('@/features/lesson/LessonPage'), 'LessonPage');
const ProblemPage = page(() => import('@/features/problem/ProblemPage'), 'ProblemPage');
const ExamPage = page(() => import('@/features/exam/ExamPage'), 'ExamPage');
const ReviewsPage = page(() => import('@/features/review/ReviewsPage'), 'ReviewsPage');
const ReviewPage = page(() => import('@/features/review/ReviewPage'), 'ReviewPage');
const HistoryPage = page(() => import('@/features/history/HistoryPage'), 'HistoryPage');
const ColdPage = page(() => import('@/features/cold/ColdPage'), 'ColdPage');
const WeaknessPage = page(() => import('@/features/weakness/WeaknessPage'), 'WeaknessPage');
const AttemptPage = page(() => import('@/features/history/AttemptPage'), 'AttemptPage');
const PracticePage = page(() => import('@/features/practice/PracticePage'), 'PracticePage');
const BankPage = page(() => import('@/features/bank/BankPage'), 'BankPage');
const GuidedPage = page(() => import('@/features/guided/GuidedPage'), 'GuidedPage');
const NotebookPage = page(() => import('@/features/notebook/NotebookPage'), 'NotebookPage');
const BackupPage = page(() => import('@/features/backup/BackupPage'), 'BackupPage');

export function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <Routes>
        <Route path="pizarra/:id" element={<Suspense fallback={null}><BoardPage /></Suspense>} />
        <Route element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="modulo/:moduleId" element={<ModulePage />} />
          <Route path="leccion/:lessonId" element={<LessonPage />} />
          <Route path="problema/:problemId" element={<ProblemPage />} />
          <Route path="examen/:moduleId" element={<ExamPage />} />
          <Route path="repasos" element={<ReviewsPage />} />
          <Route path="repaso/:moduleId" element={<ReviewPage />} />
          <Route path="historial" element={<HistoryPage />} />
          <Route path="debilidades" element={<WeaknessPage />} />
          <Route path="frio/:problemId" element={<ColdPage />} />
          <Route path="historial/:at" element={<AttemptPage />} />
          <Route path="practica" element={<PracticePage />} />
          <Route path="banco" element={<BankPage />} />
          <Route path="simulacro" element={<MockPage />} />
          <Route path="pizarras" element={<BoardsPage />} />
          <Route path="guiadas" element={<GuidedPage />} />
          <Route path="guiadas/:id" element={<GuidedPage />} />
          <Route path="cuaderno" element={<NotebookPage />} />
          <Route path="respaldo" element={<BackupPage />} />
          <Route path="*" element={<p className="center muted">404 · esa ruta no existe</p>} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
