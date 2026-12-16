import { useState } from 'react';
import type { RubricItem } from '@/content/types';
import { useProgress } from '@/state/progress';
import { Button } from '@/ui/primitives/Button';
import { Markdown } from '@/ui/primitives/Markdown';
import { Seg } from '@/ui/primitives/Seg';
import { biasFor, finalScore, fmtBias, levelPoints, MISTAKE_CHECKS, pickChecks, type Level } from './grading';

/**
 * Autoevaluación en 3 pasos: dices qué nota crees tener (calibración), das cada criterio completo, a medias o nada
 * diciendo dónde lo justificas, y respondes las preguntas de tus errores más repetidos (cada "sí" resta 1).
 */
export function RubricCheck({ rubric, problemId, onScore }: { rubric: RubricItem[]; problemId: string; onScore: (score: number) => void }) {
  const { notes, calibration, addCalibration } = useProgress();
  const [checks] = useState(() => pickChecks(notes));
  const [guess, setGuess] = useState<number | null>(null);
  const [levels, setLevels] = useState<Level[]>(() => rubric.map(() => 0));
  const [proof, setProof] = useState<string[]>(() => rubric.map(() => ''));
  const [answers, setAnswers] = useState<(boolean | null)[]>(() => checks.map(() => null));
  const b = biasFor(calibration, problemId.slice(0, 3));
  const admitted = answers.filter(Boolean).length;
  const score = finalScore(rubric, levels, admitted);
  const ready = guess !== null && levels.every((l, k) => l === 0 || proof[k].trim().length >= 3) && answers.every((a) => a !== null);
  const id = (s: string) => `${problemId}-${s}`;

  return (
    <div className="prose">
      <p><strong>1. Antes de ver la rúbrica: ¿cuánto crees que sacaste?</strong></p>
      {b !== null && Math.abs(b) >= 0.5 && (
        <p className="small warn">Ojo: en tus últimas notas te pones {fmtBias(b)} {b > 0 ? 'de más' : 'de menos'} en promedio.</p>
      )}
      <Seg name={id('guess')} value={guess} options={[0, 1, 2, 3, 4, 5, 6, 7].map((n) => [n, String(n)])} onChange={setGuess} />

      {guess !== null && (
        <>
          <p><strong>2. Criterio por criterio.</strong> <span className="muted small">Para darlo, di dónde lo justificas: copia la frase o el paso de tu prueba.</span></p>
          <ul className="rubric">
            {rubric.map((r, k) => (
              <li key={k}>
                <span><strong>{r.points} {r.points === 1 ? 'punto' : 'puntos'}</strong> <Markdown text={r.criterion} className="" /></span>
                <Seg name={id(`c${k}`)} value={levels[k]}
                  options={r.points >= 2 ? [[0, 'Nada'], [1, `A medias (${levelPoints(r, 1)})`], [2, 'Completo']] : [[0, 'Nada'], [2, 'Completo']]}
                  onChange={(l) => setLevels(levels.map((x, j) => (j === k ? l : x)))} />
                {levels[k] > 0 && (
                  <input className="input" value={proof[k]} aria-label={`Dónde justificas el criterio ${k + 1}`}
                    placeholder="Ej. «como n² ≡ 1 (mod 8) para n impar…» o «paso 3 de mi hoja»"
                    onChange={(e) => setProof(proof.map((x, j) => (j === k ? e.target.value : x)))} />
                )}
              </li>
            ))}
          </ul>

          <p><strong>3. Tus errores de siempre.</strong> <span className="muted small">Salen de tu cuaderno de errores. Cada «sí» resta 1 punto.</span></p>
          <ul className="rubric">
            {checks.map((t, k) => (
              <li key={t}>
                <span>{MISTAKE_CHECKS[t]}</span>
                <Seg name={id(`m${k}`)} value={answers[k]} options={[[false, 'No'], [true, 'Sí, me pasó']]}
                  onChange={(v) => setAnswers(answers.map((x, j) => (j === k ? v : x)))} />
              </li>
            ))}
          </ul>
          <Button disabled={!ready} onClick={() => { addCalibration({ problemId, guess, score }); onScore(score); }}>
            Calificar: {score}/7
          </Button>
          {ready && <p className="muted small">Creías {guess}/7 y te da {score}/7.</p>}
        </>
      )}
    </div>
  );
}
