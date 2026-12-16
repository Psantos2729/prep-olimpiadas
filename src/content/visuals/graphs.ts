import type { P } from '@/features/visual/geo';
import type { GeoVisual } from '@/features/visual/types';

/** Grafo con vértices que se arrastran. Dirigido: [a, b] es una flecha de a hacia b (a le ganó a b). */
export function graph(note: string, nodes: Record<string, P>, edges: [string, string][], directed = false): GeoVisual {
  const names = Object.keys(nodes);
  return {
    kind: 'geo', note, points: nodes,
    draw: (p) => edges.map(([a, b]) => (directed ? { arrow: [p[a], p[b]], tone: 'amber' } : { seg: [p[a], p[b]], tone: 'amber' })),
    measures: () => names.map((n) => {
      const out = edges.filter((e) => e[0] === n).length, deg = out + edges.filter((e) => e[1] === n).length;
      return directed ? [`${n} ganó`, String(out)] : [`grado de ${n}`, `${deg}${deg % 2 ? ' (impar)' : ''}`];
    }),
  };
}

// Torneo de 5 equipos (las 10 parejas, cada una con su ganador).
const TEAMS: Record<string, P> = { A: [50, 8], B: [86, 30], C: [72, 64], D: [28, 64], E: [14, 30] };
const MATCHES: [string, string][] = [['A', 'B'], ['A', 'C'], ['A', 'D'], ['E', 'A'], ['B', 'C'], ['D', 'B'], ['B', 'E'], ['C', 'D'], ['E', 'C'], ['E', 'D']];

export const graphs: Record<string, GeoVisual> = {
  'M10-E08': graph('Una casa con techo y diagonales. Mira qué vértices tienen grado impar e intenta dibujarla de un trazo empezando en uno de ellos.',
    { A: [25, 64], B: [75, 64], C: [75, 32], D: [25, 32], E: [50, 6] },
    [['A', 'B'], ['B', 'C'], ['C', 'D'], ['D', 'A'], ['A', 'C'], ['B', 'D'], ['C', 'E'], ['D', 'E']]),
  'M10-E06': graph('Todos los vértices tienen grado 2 o más. Camina desde uno sin repetir la arista por la que llegaste: ¿por qué tarde o temprano repites un vértice?',
    { A: [15, 15], B: [45, 10], C: [80, 18], D: [85, 55], E: [50, 62], F: [18, 52] },
    [['A', 'B'], ['B', 'C'], ['C', 'D'], ['D', 'E'], ['E', 'F'], ['F', 'A'], ['B', 'E'], ['A', 'E']]),
  'M10-E11': graph('Un torneo de 5: cada flecha va del ganador al perdedor. Busca un orden en que cada equipo le ganó al siguiente.',
    TEAMS, MATCHES, true),
  'M09-E11': graph('El mismo tipo de torneo. Toma al equipo con más victorias: a cada equipo que no le ganó, ¿le ganó alguien a quien él sí le ganó?',
    TEAMS, MATCHES, true),
};
