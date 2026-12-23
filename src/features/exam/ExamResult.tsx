import { Link } from 'react-router-dom';
import { getProblem } from '@/content/load';
import type { ModuleDef } from '@/content/types';
import { problemNoteId } from '@/features/notebook/blanks';
import { Markdown } from '@/ui/primitives/Markdown';
import { Panel } from '@/ui/primitives/Panel';
import { BossFight } from './Rewards';

/** Nota final y, por problema, tus puntos con la solución modelo para repasar. */
export function ExamResult({ mod, percent, scores, hintedAt }: {
  mod: ModuleDef; percent: number; scores: Record<string, number>; hintedAt?: string; // id del intento si abriste pistas
}) {
  const passed = percent >= mod.passScore;
  return (
    <>
      <h1 className="display">{passed ? `¡Dominaste ${mod.id}!` : 'Todavía no'}</h1>
      <BossFight hits={Object.values(scores).filter((s) => s >= 4).length} passed={passed} />
      <p className={`verdict verdict--${passed ? 'ok' : 'bad'}`}>
        {percent} % (necesitas {mod.passScore} %). {passed ? 'Se abren los módulos que dependen de este.' : 'Repasa las soluciones; podrás reintentarlo en 1 hora.'}
      </p>
      {hintedAt && <Link to={`/historial/${encodeURIComponent(hintedAt)}`}>¿Abriste una pista sin querer? Recupera esos puntos →</Link>}
      {Object.entries(scores).map(([id, s]) => {
        const p = getProblem(id);
        return p ? (
          <Panel key={id}>
            <div className="row between"><strong>{p.title}</strong><span className="tag">{s}/7</span></div>
            <details>
              <summary className="small">Ver solución modelo</summary>
              <Markdown text={p.solution} />
            </details>
            <Link className="small" to={`/cuaderno?editar=${encodeURIComponent(problemNoteId(id))}`}>{s < 7 ? 'Escribe por qué fallaste en tu cuaderno de errores →' : 'Anotarlo en el cuaderno →'}</Link>
          </Panel>
        ) : null;
      })}
      <Link to="/" className="btn btn--primary">Volver a la ruta</Link>
    </>
  );
}
