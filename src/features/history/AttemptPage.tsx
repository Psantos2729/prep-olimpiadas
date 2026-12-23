import { Link, useLocation, useParams } from 'react-router-dom';
import { getModule, getProblem } from '@/content/load';
import type { ProblemDef } from '@/content/types';
import { useProgress } from '@/state/progress';
import { Markdown } from '@/ui/primitives/Markdown';
import { Panel } from '@/ui/primitives/Panel';
import { ReviewBadge } from '@/features/exam/Rewards';
import { HINT_LEVELS } from '@/features/problem/Hints';
import { ForgiveHint } from './ForgiveHint';
import { KIND, when } from './HistoryPage';

/** Lo que respondiste, como texto legible. */
function Answer({ p, value }: { p: ProblemDef; value: string | undefined }) {
  if (!value?.trim()) return <p className="muted small">Sin respuesta escrita.</p>;
  if (p.kind === 'choice') return <Markdown text={`Elegiste: ${p.options[Number(value)] ?? value}`} />;
  if (p.kind === 'proof') return <Markdown text={value} user className="prose preview" />;
  return <p>Respondiste: <code>{value}</code></p>;
}

/** Revisión de un examen o repaso: tu respuesta, tus puntos y la solución modelo. */
export function AttemptPage() {
  const { at = '' } = useParams();
  const fresh = (useLocation().state as { fresh?: boolean } | null)?.fresh;
  const attempt = useProgress((s) => s.history.find((a) => a.at === at));
  if (!attempt) return <p className="center muted">No encontré ese intento.</p>;
  const mod = getModule(attempt.moduleId);

  return (
    <main className="col">
      <Link to="/historial" className="crumbs">← Historial</Link>
      <h1 className="display">{KIND[attempt.kind]} · {attempt.moduleId}</h1>
      <p role="status" className={`verdict verdict--${attempt.passed ? 'ok' : 'bad'}`}>
        {attempt.percent} % · {attempt.passed ? 'aprobado' : 'no aprobado'} <span className="muted small">· {when(attempt.at)}</span>
      </p>
      {fresh && attempt.kind === 'review' && attempt.passed && <ReviewBadge />}
      {attempt.kind === 'review' && !attempt.passed && mod && (
        <Panel tone="warn">
          <p>{mod.id} quedó reabierto. <Link to={`/examen/${mod.id}`}>Vuelve a presentar su examen →</Link></p>
        </Panel>
      )}
      {Object.entries(attempt.scores).map(([id, s], k) => {
        const p = getProblem(id);
        if (!p) return null;
        const level = attempt.hints?.[id] ?? 0;
        return (
          <Panel key={id}>
            <div className="row between">
              <strong>{k + 1}. {p.title}</strong>
              <span className={s === 7 ? 'ok' : s === 0 ? 'warn' : ''}>{s === 7 ? '✓' : s === 0 ? '×' : ''} {s}/7</span>
            </div>
            <Markdown text={p.statement} />
            {level > 0 && <p className="warn small">Con ayuda: abriste hasta «{HINT_LEVELS[level - 1]}».</p>}
            {level > 0 && mod && <ForgiveHint attempt={attempt} problem={p} mod={mod} />}
            <Answer p={p} value={attempt.answers[id]} />
            <details>
              <summary className="small">Ver solución modelo</summary>
              <Markdown text={p.solution} />
            </details>
          </Panel>
        );
      })}
    </main>
  );
}
