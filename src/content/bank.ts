// Banco de olimpiadas pasadas: problemas sueltos de competencias reales, para practicar fuera de la ruta.
// Viven en content/banco/<COMPETENCIA>-<AÑO>.json, un arreglo por competencia y año.

export type Topic = 'algebra' | 'numeros' | 'combinatoria' | 'geometria';

export interface BankProblem {
  id: string; // 'OMCC-2012-P1'
  competition: string; // clave de COMPETITIONS
  year: number;
  number: number; // número del problema en la prueba
  topic: Topic;
  level: 1 | 2 | 3 | 4; // escala de la ruta: 1 entrada, 2 regional, 3 IMO fácil-medio, 4 IMO difícil
  statement: string; // redactado en español, con $fórmulas$
  hints: string[]; // 2: idea pequeña e idea más grande; el nivel 3 es buscar la discusión de la fuente
  verified: boolean; // true: traducido del enunciado oficial; false: redactado de memoria, falta cotejarlo
  solution?: string; // solución propia paso a paso, de content/banco/soluciones/<id>.md
}

export const COMPETITIONS: Record<string, string> = {
  OMCC: 'Centroamericana y del Caribe',
  OIM: 'Iberoamericana',
  IMO: 'Internacional (IMO)',
  EGMO: 'Europea femenil (EGMO)',
  CONO: 'Cono Sur',
  PERU: 'Selectivo de Perú (Cono Sur)',
};

export const TOPICS: Record<Topic, string> = {
  algebra: 'Álgebra',
  numeros: 'Teoría de números',
  combinatoria: 'Combinatoria',
  geometria: 'Geometría',
};

export const LEVELS = ['', 'Entrada', 'Regional', 'IMO fácil-medio', 'IMO difícil'];

const files = import.meta.glob<BankProblem[]>('../../content/banco/*.json', { eager: true, import: 'default' });

// Las soluciones van aparte para que el generador de los JSON no las pise.
const solutions = import.meta.glob<string>('../../content/banco/soluciones/*.md', { eager: true, query: '?raw', import: 'default' });
export const SOLUTION_IDS = Object.keys(solutions).map((path) => path.split('/').pop()!.replace('.md', ''));

export const BANK: BankProblem[] = Object.values(files)
  .flat()
  .map((p) => ({ ...p, solution: solutions[`../../content/banco/soluciones/${p.id}.md`] }))
  .sort((a, b) => b.year - a.year || a.competition.localeCompare(b.competition) || a.number - b.number);

export interface BankFilter {
  competition?: string;
  topic?: Topic;
  level?: number;
  pending?: boolean; // solo los que no has resuelto
}

/** Los problemas que pasan el filtro; `solved` dice cuáles ya resolviste. */
export const filterBank = (list: BankProblem[], f: BankFilter, solved: (id: string) => boolean) =>
  list.filter(
    (p) =>
      (!f.competition || p.competition === f.competition) &&
      (!f.topic || p.topic === f.topic) &&
      (!f.level || p.level === f.level) &&
      (!f.pending || !solved(p.id)),
  );

/** Búsqueda de la discusión del problema en AoPS (ahí están las soluciones; no se copian al repo). */
export const sourceSearch = (p: BankProblem) =>
  `https://www.google.com/search?q=${encodeURIComponent(`${p.competition} ${p.year} problem ${p.number} site:artofproblemsolving.com`)}`;
