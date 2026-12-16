import { Link } from 'react-router-dom';
import { getModule } from '@/content/load';
import { bias, fmtBias } from '@/features/problem/grading';
import { useProgress } from '@/state/progress';

export const KIND = { exam: 'Examen', review: 'Repaso' } as const;
export const when = (iso: string) =>
  new Date(iso).toLocaleString('es', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });

/** Todos los exámenes y repasos terminados, del más nuevo al más viejo. */
export function HistoryPage() {
  const history = useProgress((s) => s.history);
  const calibration = useProgress((s) => s.calibration);
  const byModule = [...new Set(calibration.map((c) => c.problemId.slice(0, 3)))].sort()
    .map((m) => [m, bias(calibration.filter((c) => c.problemId.startsWith(m)))] as const)
    .filter((x): x is readonly [string, number] => x[1] !== null);
  return (
    <main className="col">
      <h1 className="display">Historial</h1>
      <Link to="/debilidades" className="small">Ver tu punto flojo y qué practicar hoy →</Link>
      <Link to="/simulacro" className="small">Tus simulacros con reloj →</Link>
      {byModule.length > 0 && (
        <section>
          <h2>Calibración en demostraciones</h2>
          <p className="muted small">Nota que creías tener menos la que te dio la rúbrica (promedio de tus últimas 10, con 3 o más).</p>
          <ul className="items">
            {byModule.map(([m, b]) => (
              <li key={m}>
                <span>{m} {getModule(m)?.title}</span>
                <span className={Math.abs(b) < 0.5 ? 'ok' : 'warn'}>
                  {fmtBias(b)} {Math.abs(b) < 0.5 ? '· bien calibrado' : b > 0 ? '· te pones de más' : '· te pones de menos'}
                </span>
              </li>
            ))}
          </ul>
        </section>
      )}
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
