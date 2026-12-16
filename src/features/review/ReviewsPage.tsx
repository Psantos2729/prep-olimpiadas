import { Link } from 'react-router-dom';
import { getProblem, MODULES } from '@/content/load';
import { useProgress } from '@/state/progress';
import { REVIEW_DAYS, reviewState } from '@/state/reviews';
import { COLD_DAYS, coldDue } from '@/features/cold/cold';

const fecha = (ms: number) => new Date(ms).toLocaleDateString('es', { day: 'numeric', month: 'short' });

/** Calendario de repasos: lo que toca hoy, lo que viene y lo ya consolidado. */
export function ReviewsPage() {
  const { exams, history, cold } = useProgress();
  const frio = coldDue(cold);
  const rows = MODULES.map((m) => ({ m, s: reviewState(m.id, exams[m.id], history) }));
  const reopened = MODULES.filter((m) => exams[m.id]?.reopened);
  const due = rows.filter((r) => r.s?.due);
  const later = rows.filter((r) => r.s?.dueAt && !r.s.due).sort((a, b) => a.s!.dueAt! - b.s!.dueAt!);
  const done = rows.filter((r) => r.s && !r.s.dueAt);

  return (
    <main className="col">
      <h1 className="display">Repasos</h1>
      <p className="muted">
        Cada módulo dominado se repasa a los {REVIEW_DAYS.join(', ')} días. Tras el último queda consolidado.
      </p>
      {reopened.length > 0 && (
        <>
          <h2 className="label">Reabiertos · vuelve a presentar el examen</h2>
          <ul className="items">
            {reopened.map((m) => <li key={m.id}><Link to={`/examen/${m.id}`}><span>{m.id} · {m.title}</span><span className="warn">examen →</span></Link></li>)}
          </ul>
        </>
      )}
      <h2 className="label">Toca hoy</h2>
      {due.length ? (
        <ul className="items">
          {due.map(({ m, s }) => (
            <li key={m.id}><Link to={`/repaso/${m.id}`}><span>{m.id} · {m.title}</span><span className="accent">repaso {s!.stage + 1} →</span></Link></li>
          ))}
        </ul>
      ) : (
        <p className="muted">Nada por hoy.</p>
      )}
      <h2 className="label">Corrección en frío</h2>
      {frio.length ? (
        <ul className="items">
          {frio.map((c) => (
            <li key={c.problemId}><Link to={`/frio/${c.problemId}`}><span>{getProblem(c.problemId)?.title} <span className="muted small">· te pusiste {c.score}/7</span></span><span className="accent">recalificar →</span></Link></li>
          ))}
        </ul>
      ) : (
        <p className="muted small">Cada demostración de práctica vuelve aquí {COLD_DAYS} días después{cold.length ? ` (${cold.length} enfriándose)` : ''}.</p>
      )}
      {later.length > 0 && (
        <>
          <h2 className="label">Próximos</h2>
          <ul className="items">
            {later.map(({ m, s }) => (
              <li key={m.id}><Link to={`/repaso/${m.id}`}><span>{m.id} · {m.title}</span><span className="muted">repaso {s!.stage + 1} · {fecha(s!.dueAt!)}</span></Link></li>
            ))}
          </ul>
        </>
      )}
      {done.length > 0 && (
        <>
          <h2 className="label">Consolidados</h2>
          <ul className="items">
            {done.map(({ m }) => <li key={m.id}><Link to={`/modulo/${m.id}`}><span>{m.id} · {m.title}</span><span className="ok">✓</span></Link></li>)}
          </ul>
        </>
      )}
    </main>
  );
}
