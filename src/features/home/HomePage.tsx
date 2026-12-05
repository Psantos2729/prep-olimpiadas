import { Link } from 'react-router-dom';
import { lessonsOf, MODULES, problemsOf } from '@/content/load';
import { isExamOnly } from '@/content/types';
import { moduleStatus } from '@/state/mastery';
import { useProgress } from '@/state/progress';
import { Panel } from '@/ui/primitives/Panel';
import { ProgressBar } from '@/ui/primitives/ProgressBar';

const LABEL = { locked: 'bloqueado', open: 'abierto', mastered: 'dominado ✓' } as const;

/** Portada: la ruta completa agrupada por islas, con el avance de cada módulo. */
export function HomePage() {
  const { exams, lessonsRead, problems } = useProgress();
  const islands = [...new Set(MODULES.map((m) => m.island))];

  return (
    <main className="col">
      <h1 className="display">Ruta de olimpiadas</h1>
      <p className="muted">
        Cada módulo se abre al dominar el anterior (examen al 85 %). Las lecciones resumen la teoría y enlazan a los
        handouts originales; los problemas traen su fuente.
      </p>
      {islands.map((island) => (
        <section key={island} className="island">
          <h2 className="island__name">{island}</h2>
          {MODULES.filter((m) => m.island === island).map((m) => {
            const status = moduleStatus(m, exams);
            const items = [
              ...lessonsOf(m.id).map((l) => lessonsRead.includes(l.id)),
              ...problemsOf(m.id).filter((p) => !isExamOnly(p) && !p.challenge).map((p) => !!problems[p.id]?.solved),
            ];
            const done = items.filter(Boolean).length;
            return (
              <Link key={m.id} to={`/modulo/${m.id}`} aria-label={`${m.id} ${m.title}, ${LABEL[status]}`}>
                <Panel className={`modcard modcard--${status}`}>
                  <span className="modcard__id">{m.id}</span>
                  <span className="modcard__body">
                    <span className="row between">
                      <strong>{m.title}</strong>
                      <span className={`tag ${status === 'mastered' ? 'tag--ok' : ''}`}>{LABEL[status]}</span>
                    </span>
                    <span className="muted small">{m.summary}</span>
                    {items.length > 0 && <ProgressBar value={done} max={items.length} label={`Avance de ${m.id}`} />}
                  </span>
                </Panel>
              </Link>
            );
          })}
        </section>
      ))}
    </main>
  );
}
