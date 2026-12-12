// Tipos del contenido que vive en /content.
export interface ModuleDef {
  id: string; // 'M00'
  position: number;
  zone: number; // 1–6, ver src/content/zones.ts
  title: string;
  summary: string;
  prerequisites: string[];
  sources: string[]; // ids de /mnt/project-files/olimpiadas/catalogo.json
  passScore: number; // % mínimo del examen de dominio
  examMinutes: number;
}

/** Lección en markdown con $fórmulas$; el título es su primera línea `# ...`. */
export interface LessonDef {
  id: string; // 'M00-L01'
  moduleId: string;
  title: string;
  body: string;
  quiz?: QuizQuestion[]; // preguntas de cierre, de lessons/NN-nombre.cierre.json
}

/** Pregunta de cierre: con `options` es de opción (answer = índice); sin ellas, numérica (answer = expresión). */
export interface QuizQuestion {
  section: string; // título de la sección `## ...` que revisa, para mandar a repasarla
  q: string;
  options?: string[];
  answer: number | string;
  why: string; // se muestra al responder
}

export interface RubricItem {
  criterion: string;
  points: number; // los puntos de una rúbrica suman 7
}

interface ProblemBase {
  id: string; // 'M00-E01' (práctica) o 'M00-X01' (solo examen)
  title: string;
  source: string; // 'OMA 2019 Nacional N1 P2' o 'Clásico'
  statement: string; // markdown con $fórmulas$
  hints: string[]; // exactamente 2: idea pequeña e idea más grande; el nivel 3 es `solution`
  solution: string; // solución modelo, se ve solo al terminar el intento
  links?: { label: string; url: string }[];
  challenge?: boolean; // reto opcional: no cuenta para el avance
}

/** Respuesta numérica: se guarda el hash de la forma canónica (`npm run hash`). */
export interface NumericProblem extends ProblemBase {
  kind: 'numeric';
  answerHash: string;
}

export interface ChoiceProblem extends ProblemBase {
  kind: 'choice';
  options: string[];
  answer: number; // índice de la opción correcta
}

export interface ProofProblem extends ProblemBase {
  kind: 'proof';
  rubric: RubricItem[];
}

export type ProblemDef = NumericProblem | ChoiceProblem | ProofProblem;

/** Los problemas X solo salen en el examen de dominio. */
export const isExamOnly = (p: ProblemDef) => /-X\d+$/.test(p.id);
