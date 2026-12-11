import { Button } from '@/ui/primitives/Button';
import { Markdown } from '@/ui/primitives/Markdown';

/** Nombre de cada nivel de ayuda; el último siempre es la solución completa. */
export const HINT_LEVELS = ['Idea pequeña', 'Idea más grande', 'Solución'];

/**
 * Pistas por niveles: primero una idea pequeña, luego una más grande y al final la solución.
 * `onSolution` se llama al pedir el nivel 3; quien lo usa decide qué pasa (en práctica, se termina el intento).
 */
export function Hints({ hints, shown, onShow, onSolution, cost, solutionLabel = 'Ver la solución' }: {
  hints: string[];
  shown: number;
  onShow: () => void;
  onSolution: () => void;
  cost?: (level: number) => string; // texto extra en el botón, p. ej. lo que resta en el examen
  solutionLabel?: string;
}) {
  const level = shown + 1;
  const isSolution = shown >= hints.length;
  return (
    <div className="prose">
      {hints.slice(0, shown).map((h, k) => (
        <div key={k} className="hint enter">
          <strong className="warn small">Nivel {k + 1} · {HINT_LEVELS[k]}</strong>
          <Markdown text={h} />
        </div>
      ))}
      <Button variant="ghost" onClick={isSolution ? onSolution : onShow}>
        {isSolution ? `Nivel 3 · ${solutionLabel}` : `Nivel ${level} · ${HINT_LEVELS[shown]}`}
        {cost ? ` ${cost(level)}` : ''}
      </Button>
    </div>
  );
}
