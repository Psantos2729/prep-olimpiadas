import type { CSSProperties } from 'react';
import { Link } from 'react-router-dom';
import { lessonsOf, MODULES, problemsOf } from '@/content/load';
import { isExamOnly } from '@/content/types';
import { bgUrl, ZONES } from '@/content/zones';
import { moduleStatus } from '@/state/mastery';
import { useProgress } from '@/state/progress';
import { reviewState } from '@/state/reviews';
import { ProgressBar } from '@/ui/primitives/ProgressBar';

const LABEL = { locked: '🔒', open: 'abierto', mastered: '✓' } as const;

/** Portada: El Ascenso. Las 6 zonas apiladas de abajo (Valle) hacia arriba (Valhalla). */
export function HomePage() {
  const { exams, lessonsRead, problems, history } = useProgress();
  const due = MODULES.filter((m) => reviewState(m.id, exams[m.id], history)?.due || exams[m.id]?.reopened).length;
  const current = MODULES.find((m) => moduleStatus(m, exams) !== 'mastered');
  const hereZone = current?.zone ?? ZONES.length + 1;

  return (
    <main className="col">
      <h1 className="display">El Ascenso</h1>
      <p className="muted">
        Sube zona por zona. Cada módulo se abre al dominar el anterior (examen al 85 %), y el último módulo de cada zona
        termina con la pelea contra su enemigo.
      </p>
      {due > 0 && (
        <Link to="/repasos" className="panel try">
          <strong className="warn">Tienes {due} {due === 1 ? 'repaso pendiente' : 'repasos pendientes'} →</strong>
        </Link>
      )}
      {[...ZONES].reverse().map((z) => {
        const state = z.n < hereZone ? 'won' : z.n === hereZone ? 'here' : 'locked';
        return (
          <section key={z.n} className={`zone zone--${state}`} style={{ '--zone': z.color } as CSSProperties}
            aria-label={`Zona ${z.n}: ${z.name}`}>
            <div className="zone__bg" style={{ backgroundImage: `url(${bgUrl(z.bossBackground)})` }} aria-hidden="true" />
            <div className="row between">
              <h2 className="zone__name">{z.n} · {z.name}</h2>
              <span className="zone__state">{state === 'won' ? 'VENCIDO ✓' : state === 'here' ? '▲ ESTÁS AQUÍ' : '🔒'}</span>
            </div>
            <p className="zone__enemy">☠ {z.enemy}</p>
            <ul className="items">
              {MODULES.filter((m) => m.zone === z.n).map((m) => {
                const status = moduleStatus(m, exams);
                const items = [
                  ...lessonsOf(m.id).map((l) => lessonsRead.includes(l.id)),
                  ...problemsOf(m.id).filter((p) => !isExamOnly(p) && !p.challenge).map((p) => !!problems[p.id]?.solved),
                ];
                return (
                  <li key={m.id}>
                    <Link to={`/modulo/${m.id}`} className={`modrow modrow--${status}`}>
                      <span className="modrow__id">{m.id}</span>
                      <span className="modrow__body">
                        <span>{m.title}</span>
                        {status === 'open' && items.length > 0 && (
                          <ProgressBar value={items.filter(Boolean).length} max={items.length} label={`Avance de ${m.id}`} />
                        )}
                      </span>
                      <span className={status === 'mastered' ? 'ok' : 'muted'}>{LABEL[status]}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </section>
        );
      })}
    </main>
  );
}
