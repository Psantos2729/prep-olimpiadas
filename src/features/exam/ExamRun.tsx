import { useEffect, useState } from 'react';
import type { ProblemDef } from '@/content/types';
import type { ExamRun as Run } from '@/state/progress';
import { HINT_CAP } from '@/state/mastery';
import { Hints } from '@/features/problem/Hints';
import { Button } from '@/ui/primitives/Button';
import { HoldButton } from '@/ui/primitives/HoldButton';
import { Visual } from '@/features/visual/Visual';
import { Board } from '@/features/board/Board';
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
  onHint: (id: string, by: 1 | -1) => void; // +1 abre el siguiente nivel de ayuda; -1 anula el último
  onSubmit: () => void;
}

/** El examen en curso: cronómetro y una respuesta por problema. Al acabarse el tiempo se entrega solo. */
export function ExamRun({ run, problems, minutes, onAnswer, onHint, onSubmit }: Props) {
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
        <span className="muted small">
          Cada pista baja el tope del problema: idea pequeña, máx. 5/7; idea grande, máx. 3/7; solución, 0. Las
          demostraciones se califican con la rúbrica al entregar.
        </span>
        <span className={`timer ${left < 5 * 60_000 ? 'timer--low' : ''}`} role="timer" aria-label="Tiempo restante">
          {mmss(left)}
        </span>
      </div>
      {problems.map((p, k) => {
        const level = run.hints?.[p.id] ?? 0;
        return (
          <Panel key={p.id}>
            <div className="row between">
              <strong>Problema {k + 1}</strong>
              <span className="tag">{p.source}</span>
            </div>
            <Markdown text={p.statement} />
            <Board problemId={p.id} />
            <Visual problemId={p.id} onIdea={level < 2 ? () => onHint(p.id, 1) : undefined} />
            {level < 3 && (
              <Hints hints={p.hints} shown={Math.min(level, 2)} onShow={() => onHint(p.id, 1)} onSolution={() => onHint(p.id, 1)}
                cost={(n) => `(máx. ${HINT_CAP[n]}/7)`} />
            )}
            {level === 3 && (
              <div className="hint enter">
                <strong className="warn small">Solución (este problema vale 0)</strong>
                <Markdown text={p.solution} />
              </div>
            )}
            {level > 0 && (
              <HoldButton onHold={() => onHint(p.id, -1)}>¿Fue sin querer? Mantén 5 s y vuelve a máx. {HINT_CAP[level - 1]}/7</HoldButton>
            )}
            {level < 3 && p.kind === 'numeric' && (
              <input className="input" value={run.answers[p.id] ?? ''} onChange={(e) => onAnswer(p.id, e.target.value)}
                aria-label={`Respuesta al problema ${k + 1}`} placeholder="Ej. 720, 7/2 o 2^10" autoComplete="off" />
            )}
            {level < 3 && p.kind === 'choice' &&
              p.options.map((o, j) => (
                <label key={j} className="choice">
                  <input type="radio" name={p.id} checked={run.answers[p.id] === String(j)} onChange={() => onAnswer(p.id, String(j))} />
                  <Markdown text={o} className="" />
                </label>
              ))}
            {level < 3 && p.kind === 'proof' && (
              <textarea className="input proof-input" value={run.answers[p.id] ?? ''} onChange={(e) => onAnswer(p.id, e.target.value)}
                aria-label={`Demostración del problema ${k + 1}`} placeholder="Escribe tu prueba (o déjalo vacío si la hiciste en papel)." />
            )}
          </Panel>
        );
      })}
      <Button onClick={onSubmit}>Entregar examen</Button>
    </>
  );
}
