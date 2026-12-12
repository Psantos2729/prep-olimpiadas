import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { GUIDED } from '@/content/guided';
import { useProgress } from '@/state/progress';
import { GuidedRun } from './GuidedRun';

/** /guiadas: lista de resoluciones guiadas; /guiadas/:id: resolver una paso a paso. */
export function GuidedPage() {
  const { id } = useParams();
  const problems = useProgress((s) => s.problems);
  const [round, setRound] = useState(0);
  const g = GUIDED.find((x) => x.id === id);

  if (id && !g) return <p className="center muted">Esa resolución guiada no existe.</p>;
  if (g) {
    return (
      <main className="col">
        <Link to="/guiadas" className="small">← todas las guiadas</Link>
        <GuidedRun key={round} g={g} onRestart={() => setRound(round + 1)} />
      </main>
    );
  }
  return (
    <main className="col">
      <h1 className="display">Resoluciones guiadas</h1>
      <p className="muted">
        Problemas resueltos contigo, una pregunta a la vez: qué probar primero, qué idea usar, qué cuenta hacer. Si
        fallas, aparece una pista; si fallas dos veces, puedes ver la respuesta y seguir. La idea es practicar el
        camino del pensamiento, no solo llegar al resultado.
      </p>
      <ul className="items">
        {GUIDED.map((x) => (
          <li key={x.id}>
            <Link to={`/guiadas/${x.id}`}>
              <span>{x.title} <span className="muted small">· {x.topic} · {x.steps.length} pasos</span></span>
              {problems[x.id]?.solved && <span className="ok">✓</span>}
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
