import { useState } from 'react';
import type { ChoiceProblem, NumericProblem } from '@/content/types';
import { answerHash } from '@/lib/answer';
import { Button } from '@/ui/primitives/Button';
import { Markdown } from '@/ui/primitives/Markdown';
import { Seg } from '@/ui/primitives/Seg';

type Sure = 'sure' | 'doubt' | 'guess';

type Verdict = { ok: boolean; msg: string } | null;

/** ¿La respuesta es correcta? Lanza Error si lo escrito no se entiende (numérico). */
export async function isCorrect(p: NumericProblem | ChoiceProblem, value: string): Promise<boolean> {
  if (p.kind === 'choice') return Number(value) === p.answer;
  return (await answerHash(p.id, value)) === p.answerHash;
}

/** Respuesta numérica u opción múltiple, calificada al momento. Si aciertas adivinando, `guessed` va en true. */
export function AutoAnswer({ problem, onResult }: {
  problem: NumericProblem | ChoiceProblem; onResult: (ok: boolean, guessed: boolean) => void;
}) {
  const [value, setValue] = useState('');
  const [sure, setSure] = useState<Sure | null>(null);
  const [verdict, setVerdict] = useState<Verdict>(null);

  async function check() {
    try {
      const ok = await isCorrect(problem, value);
      setVerdict(ok ? { ok, msg: '¡Correcto!' } : { ok, msg: 'No es correcto. Revisa y vuelve a intentar.' });
      onResult(ok, ok && sure === 'guess');
    } catch (e) {
      setVerdict({ ok: false, msg: `No entiendo la respuesta: ${(e as Error).message}.` });
    }
  }

  return (
    <form className="prose" onSubmit={(e) => { e.preventDefault(); void check(); }}>
      {problem.kind === 'numeric' ? (
        <div className="answer">
          <input className="input" value={value} onChange={(e) => setValue(e.target.value)}
            aria-label="Tu respuesta" placeholder="Ej. 720, 7/2 o 2^10" inputMode="text" autoComplete="off" />
        </div>
      ) : (
        <fieldset className="choices" style={{ border: 0, padding: 0, margin: 0 }}>
          <legend className="sr-only">Opciones</legend>
          {problem.options.map((o, k) => (
            <label key={k} className="choice">
              <input type="radio" name="choice" value={k} checked={value === String(k)} onChange={() => setValue(String(k))} />
              <Markdown text={o} className="" />
            </label>
          ))}
        </fieldset>
      )}
      <div className="row">
        <span className="small muted">¿Qué tan seguro estás?</span>
        <Seg name={`${problem.id}-sure`} value={sure} onChange={setSure}
          options={[['sure', 'Seguro'], ['doubt', 'Dudoso'], ['guess', 'Adiviné']]} />
        <Button type="submit" disabled={!value.trim() || !sure}>Comprobar</Button>
      </div>
      {verdict && (
        <p role="status" className={`verdict verdict--${verdict.ok ? 'ok' : 'bad'} enter`}>{verdict.msg}</p>
      )}
    </form>
  );
}
