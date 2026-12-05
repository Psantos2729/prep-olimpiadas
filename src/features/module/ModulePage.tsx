import { Link, useParams } from 'react-router-dom';
import { getModule, lessonsOf, problemsOf } from '@/content/load';
import { isExamOnly } from '@/content/types';
import { moduleStatus } from '@/state/mastery';
import { useProgress } from '@/state/progress';
import { isBoss, sceneOf, zoneOf } from '@/content/zones';
import { Panel } from '@/ui/primitives/Panel';
import { Scene } from '@/ui/Scene';

const KIND = { numeric: 'numérico', choice: 'opción múltiple', proof: 'demostración' } as const;

export function ModulePage() {
  const { moduleId = '' } = useParams();
  const { exams, lessonsRead, problems } = useProgress();
  const mod = getModule(moduleId);
  if (!mod) return <p className="center muted">No existe el módulo {moduleId}.</p>;

  const status = moduleStatus(mod, exams);
  const practice = problemsOf(mod.id).filter((p) => !isExamOnly(p));
  const best = exams[mod.id]?.best;
  const zone = zoneOf(mod.zone);
  const boss = isBoss(mod);

  return (
    <main className="col">
      <Scene zone={mod.zone} background={sceneOf(mod)} />
      <Link to="/" className="crumbs">← El Ascenso · {zone.name}</Link>
      <h1 className="display">{mod.id} · {mod.title}</h1>
      <p className="muted">{mod.summary}</p>
      {exams[mod.id]?.reopened && (
        <Panel tone="warn">
          <p>Fallaste un repaso de este módulo: vuelve a presentar el examen para dominarlo otra vez. Los módulos siguientes siguen abiertos.</p>
        </Panel>
      )}
      {status === 'locked' && (
        <Panel tone="warn">
          <p>
            Puedes leer las lecciones, pero los problemas y el examen se abren al dominar{' '}
            {mod.prerequisites.map((p) => <Link key={p} to={`/modulo/${p}`}>{p} </Link>)}.
          </p>
        </Panel>
      )}

      <h2 className="label">Lecciones</h2>
      <ul className="items">
        {lessonsOf(mod.id).map((l) => (
          <li key={l.id}>
            <Link to={`/leccion/${l.id}`}>
              <span>{l.title}</span>
              {lessonsRead.includes(l.id) && <span className="ok">✓</span>}
            </Link>
          </li>
        ))}
      </ul>

      <h2 className="label">Problemas</h2>
      <ul className="items">
        {practice.map((p) => {
          const r = problems[p.id];
          return (
            <li key={p.id}>
              {status === 'locked' ? (
                <span className="muted" style={{ padding: '10px 14px' }}>🔒 {p.title}</span>
              ) : (
                <Link to={`/problema/${p.id}`}>
                  <span>
                    {p.challenge && <span className="tag tag--warn">reto</span>} {p.title}{' '}
                    <span className="muted small">· {KIND[p.kind]}</span>
                  </span>
                  {r?.solved && <span className="ok">{r.score !== undefined ? `${r.score}/7` : '✓'}</span>}
                </Link>
              )}
            </li>
          );
        })}
      </ul>

      <Panel className={boss ? 'boss' : ''}>
        <strong className="label">{boss ? `☠ Jefe de zona · ${zone.enemy}` : 'Examen de dominio'}</strong>
        <p className="muted small">
          {mod.examMinutes} minutos, sin pistas, aprueba con {mod.passScore} %.
          {best !== undefined && ` Tu mejor nota: ${best} %.`}
        </p>
        {status === 'locked' ? (
          <span className="muted small">Se abre al dominar los módulos anteriores.</span>
        ) : (
          <Link to={`/examen/${mod.id}`} className="btn btn--primary">
            {status === 'mastered' ? 'Volver a presentarlo' : boss ? 'Enfrentarlo' : 'Ir al examen'}
          </Link>
        )}
      </Panel>
    </main>
  );
}
