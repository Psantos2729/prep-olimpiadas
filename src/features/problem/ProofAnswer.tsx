import { useState } from 'react';
import type { ProofProblem } from '@/content/types';
import { Button } from '@/ui/primitives/Button';
import { Markdown } from '@/ui/primitives/Markdown';
import { useProgress } from '@/state/progress';
import { ClaudeReview } from './ClaudeReview';
import { RubricCheck } from './RubricCheck';

export const PROOF_PASS = 5; // con 5/7 o más la demostración cuenta como resuelta

/** Demostración: la escribes (o la haces en papel), luego la calificas con la rúbrica. */
export function ProofAnswer({ problem, onScore }: { problem: ProofProblem; onScore: (score: number) => void }) {
  const [text, setText] = useState('');
  const [paper, setPaper] = useState(false);
  const [grading, setGrading] = useState(false);
  const [score, setScore] = useState<number | null>(null);
  const addCold = useProgress((s) => s.addCold);

  if (score !== null)
    return (
      <p role="status" className={`verdict verdict--${score >= PROOF_PASS ? 'ok' : 'bad'} enter`}>
        Tu nota: {score}/7. {score >= PROOF_PASS ? '¡Bien hecho!' : 'Vuelve a intentarlo después de leer la solución.'}
        <span className="small muted"> En 2 días te toca volver a calificarla en frío (en Repasos).</span>
      </p>
    );

  if (grading)
    return (
      <>
        {text.trim() && <Markdown text={text} user className="prose preview" />}
        <ClaudeReview problem={problem} proof={text} />
        <RubricCheck rubric={problem.rubric} problemId={problem.id}
          onScore={(s) => { setScore(s); addCold({ problemId: problem.id, text: paper ? '' : text, score: s }); onScore(s); }} />
      </>
    );

  return (
    <div className="prose">
      <label className="row small">
        <input type="checkbox" checked={paper} onChange={(e) => setPaper(e.target.checked)} />
        La hice en papel
      </label>
      {!paper && (
        <>
          <textarea className="input proof-input" value={text} onChange={(e) => setText(e.target.value)}
            aria-label="Tu demostración" placeholder="Escribe tu prueba. Usa $...$ para fórmulas, ej. $a^2+b^2$." />
          {text.trim() && <Markdown text={text} user className="prose preview" />}
        </>
      )}
      <Button disabled={!paper && !text.trim()} onClick={() => setGrading(true)}>Terminé: ver la rúbrica</Button>
    </div>
  );
}
