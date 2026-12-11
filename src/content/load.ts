import type { LessonDef, ModuleDef, ProblemDef, QuizQuestion } from './types';

// Vite incluye todo content/ en el paquete al compilar.
const moduleFiles = import.meta.glob<ModuleDef>('../../content/*/module.json', { eager: true, import: 'default' });
const lessonFiles = import.meta.glob<string>('../../content/*/lessons/*.md', {
  eager: true,
  query: '?raw',
  import: 'default',
});
const quizFiles = import.meta.glob<QuizQuestion[]>('../../content/*/lessons/*.cierre.json', { eager: true, import: 'default' });
const problemFiles = import.meta.glob<ProblemDef>('../../content/*/problems/*.json', { eager: true, import: 'default' });

/** 'content/M00-x/lessons/01-hola.md' → lección M00-L01, título de la primera línea `# `. */
export function parseLesson(path: string, raw: string): LessonDef {
  const [, moduleId, n] = path.match(/(M\d{2})-[^/]+\/lessons\/(\d{2})-/) ?? [];
  if (!moduleId) throw new Error(`Nombre de lección inválido: ${path} (usa NN-nombre.md)`);
  const [first, ...rest] = raw.split('\n');
  if (!first.startsWith('# ')) throw new Error(`${path}: la primera línea debe ser "# Título"`);
  return { id: `${moduleId}-L${n}`, moduleId, title: first.slice(2).trim(), body: rest.join('\n').trim() };
}

export const MODULES = Object.values(moduleFiles).sort((a, b) => a.position - b.position);
export const LESSONS = Object.entries(lessonFiles)
  .map(([path, raw]) => ({ ...parseLesson(path, raw), quiz: quizFiles[path.replace(/\.md$/, '.cierre.json')] }))
  .sort((a, b) => a.id.localeCompare(b.id));
export const PROBLEMS = Object.values(problemFiles).sort((a, b) => a.id.localeCompare(b.id));

export const getModule = (id: string) => MODULES.find((m) => m.id === id);
export const getLesson = (id: string) => LESSONS.find((l) => l.id === id);
export const getProblem = (id: string) => PROBLEMS.find((p) => p.id === id);
export const lessonsOf = (moduleId: string) => LESSONS.filter((l) => l.moduleId === moduleId);
export const problemsOf = (moduleId: string) => PROBLEMS.filter((p) => p.id.startsWith(`${moduleId}-`));
