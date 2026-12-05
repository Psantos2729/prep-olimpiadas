import { useState } from 'react';
import type { RubricItem } from '@/content/types';
import { Button } from '@/ui/primitives/Button';
import { Markdown } from '@/ui/primitives/Markdown';

/** Autoevaluación: marcas los criterios que cumple tu prueba y se suman sus puntos (de 7). */
export function RubricCheck({ rubric, onScore }: { rubric: RubricItem[]; onScore: (score: number) => void }) {
  const [checked, setChecked] = useState<boolean[]>(() => rubric.map(() => false));
  const score = rubric.reduce((a, r, k) => a + (checked[k] ? r.points : 0), 0);

  return (
    <div className="prose">
      <p className="muted small">Sé estricto: un criterio cuenta solo si tu prueba lo justifica completo.</p>
      <ul className="rubric">
        {rubric.map((r, k) => (
          <li key={k}>
            <label>
              <input type="checkbox" checked={checked[k]}
                onChange={(e) => setChecked(checked.map((c, j) => (j === k ? e.target.checked : c)))} />
              <span><strong>{r.points} {r.points === 1 ? 'punto' : 'puntos'}</strong> <Markdown text={r.criterion} className="" /></span>
            </label>
          </li>
        ))}
      </ul>
      <Button onClick={() => onScore(score)}>Calificar: {score}/7</Button>
    </div>
  );
}
