import { Link } from 'react-router-dom';
import { getModule } from '@/content/load';
import { useProgress } from '@/state/progress';

export const KIND = { exam: 'Examen', review: 'Repaso' } as const;
export const when = (iso: string) =>
  new Date(iso).toLocaleString('es', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });

/** Todos los exámenes y repasos terminados, del más nuevo al más viejo. */
export function HistoryPage() {
  const history = useProgress((s) => s.history);
  return (
    <main className="col">
      <h1 className="display">Historial</h1>
      {history.length === 0 && <p className="muted">Aún no presentas exámenes ni repasos.</p>}
      <ul className="items">
        {[...history].reverse().map((a) => (
          <li key={a.at}>
            <Link to={`/historial/${encodeURIComponent(a.at)}`}>
              <span>
                {KIND[a.kind]} · {a.moduleId} {getModule(a.moduleId)?.title}{' '}
                <span className="muted small">· {when(a.at)}</span>
              </span>
              <span className={a.passed ? 'ok' : 'warn'}>{a.percent} % {a.passed ? '✓' : '×'} · revisar →</span>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
