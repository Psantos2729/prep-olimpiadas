import { Link } from 'react-router-dom';
import { MODULES } from '@/content/load';
import { moduleStatus } from '@/state/mastery';
import { useProgress } from '@/state/progress';
import { weaknesses } from '@/state/weakness';
import { Panel } from '@/ui/primitives/Panel';

/** Tu tema más flojo y 3 problemas para hoy, según tus notas, pistas, intentos, calibración y exámenes. */
export function WeaknessPage() {
  const { problems, exams, calibration } = useProgress();
  const list = weaknesses(MODULES.filter((m) => moduleStatus(m, exams) !== 'locked'), { problems, exams, calibration });
  const [top, ...rest] = list;

  return (
    <main className="col">
      <h1 className="display">Tu punto flojo</h1>
      <p className="muted small">
        Sale de los problemas sin resolver, las pistas que abriste, los intentos de más, si te calificas de más y tu mejor examen.
      </p>
      {!top && <p className="muted">Todavía no hay datos: resuelve unos problemas y vuelve.</p>}
      {top && (
        <Panel>
          <strong className="accent">{top.module.id} · {top.module.title}</strong>
          <p className="small">{top.reasons.join(' · ') || 'Vas bien, pero es el que más te costó.'}</p>
          <p><strong>Para hoy:</strong></p>
          {top.picks.length ? (
            <ul className="items">
              {top.picks.map((p) => (
                <li key={p.id}><Link to={`/problema/${p.id}`}><span>{p.title}</span><span className="muted small">{p.id} →</span></Link></li>
              ))}
            </ul>
          ) : (
            <p className="small">Ya resolviste todo sin pistas. <Link to={`/examen/${top.module.id}`}>Presenta el examen →</Link></p>
          )}
        </Panel>
      )}
      {rest.length > 0 && (
        <section>
          <h2>Los demás, de más flojo a más firme</h2>
          <ul className="items">
            {rest.map((w) => (
              <li key={w.module.id}>
                <Link to={`/modulo/${w.module.id}`}>
                  <span>{w.module.id} {w.module.title}</span>
                  <span className="muted small">{w.reasons.join(' · ') || 'firme'}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </main>
  );
}
