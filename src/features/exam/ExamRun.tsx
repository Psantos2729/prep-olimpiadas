import { useEffect, useState } from 'react';
import type { ProblemDef } from '@/content/types';
import type { ExamRun as Run } from '@/state/progress';
import { Button } from '@/ui/primitives/Button';
import { Markdown } from '@/ui/primitives/Markdown';
import { Panel } from '@/ui/primitives/Panel';

const mmss = (ms: number) => {
  const s = Math.max(0, Math.ceil(ms / 1000));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
};

interface Props {
  run: Run;
  problems: ProblemDef[];
  minutes: number;
  onAnswer: (id: string, value: string) => void;
  onSubmit: () => void;
}

/** El examen en curso: cronómetro y una respuesta por problema. Al acabarse el tiempo se entrega solo. */
export function ExamRun({ run, problems, minutes, onAnswer, onSubmit }: Props) {
  const deadline = Date.parse(run.startedAt) + minutes * 60_000;
  const [now, setNow] = useState(Date.now());
  const left = deadline - now;

  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);
  useEffect(() => {
    if (left <= 0) onSubmit();
  }, [left, onSubmit]);

  return (
    <>
      <div className="row between">
        <span className="muted small">Sin pistas. Las demostraciones se califican con la rúbrica al entregar.</span>
        <span className={`timer ${left < 5 * 60_000 ? 'timer--low' : ''}`} role="timer" aria-label="Tiempo restante">
          {mmss(left)}
        </span>
      </div>
      {problems.map((p, k) => (
        <Panel key={p.id}>
          <div className="row between">
            <strong>Problema {k + 1}</strong>
            <span className="tag">{p.source}</span>
          </div>
          <Markdown text={p.statement} />
          {p.kind === 'numeric' && (
            <input className="input" value={run.answers[p.id] ?? ''} onChange={(e) => onAnswer(p.id, e.target.value)}
              aria-label={`Respuesta al problema ${k + 1}`} placeholder="Ej. 720, 7/2 o 2^10" autoComplete="off" />
          )}
          {p.kind === 'choice' &&
            p.options.map((o, j) => (
              <label key={j} className="choice">
                <input type="radio" name={p.id} checked={run.answers[p.id] === String(j)} onChange={() => onAnswer(p.id, String(j))} />
                <Markdown text={o} className="" />
              </label>
            ))}
          {p.kind === 'proof' && (
            <textarea className="input proof-input" value={run.answers[p.id] ?? ''} onChange={(e) => onAnswer(p.id, e.target.value)}
              aria-label={`Demostración del problema ${k + 1}`} placeholder="Escribe tu prueba (o déjalo vacío si la hiciste en papel)." />
          )}
        </Panel>
      ))}
      <Button onClick={onSubmit}>Entregar examen</Button>
    </>
  );
}
