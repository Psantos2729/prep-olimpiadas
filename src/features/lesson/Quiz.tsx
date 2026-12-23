import { useState } from 'react';
import type { QuizQuestion } from '@/content/types';
import { canonical } from '@/lib/answer';
import { Button } from '@/ui/primitives/Button';
import { Markdown } from '@/ui/primitives/Markdown';

/** id del `<section>` de una lección, para mandar a repasarla desde el cierre. */
export const sectionId = (title: string) =>
  `sec-${title.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-')}`;

/** Lanza Error si una respuesta numérica no se entiende. */
export function isRight(q: Pick<QuizQuestion, 'options' | 'answer'>, given: string) {
  return q.options ? Number(given) === q.answer : canonical(given) === canonical(String(q.answer));
}

export const shuffled = (n: number) => {
  const a = [...Array(n).keys()];
  for (let i = n - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

type Verdict = { ok: boolean; msg?: string };

function Question({ q, n, solved, onOk }: { q: QuizQuestion; n: number; solved: boolean; onOk: () => void }) {
  const [order, setOrder] = useState(() => shuffled(q.options?.length ?? 0));
  const [value, setValue] = useState(solved ? String(q.answer) : '');
  const [verdict, setVerdict] = useState<Verdict | undefined>(solved ? { ok: true } : undefined);

  function check() {
    try {
      const ok = isRight(q, value);
      setVerdict({ ok });
      if (ok) onOk();
    } catch (e) {
      setVerdict({ ok: false, msg: `No entiendo la respuesta: ${(e as Error).message}.` });
    }
  }
  function retry() {
    setValue('');
    setVerdict(undefined);
    setOrder(shuffled(q.options?.length ?? 0));
  }
  const done = verdict?.ok;
  const answered = verdict && !verdict.msg;

  return (
    <form className="quiz__q" onSubmit={(e) => { e.preventDefault(); check(); }}>
      <div className="row"><span className="quiz__n">{n}</span><Markdown text={q.q} /></div>
      {q.options ? (
        <fieldset className="choices" disabled={!!answered} style={{ border: 0, padding: 0, margin: 0 }}>
          <legend className="sr-only">Opciones</legend>
          {order.map((k) => (
            <label key={k} className="choice">
              <input type="radio" name={`q${n}`} value={k} checked={value === String(k)} onChange={() => setValue(String(k))} />
              <Markdown text={q.options![k]} className="" />
            </label>
          ))}
        </fieldset>
      ) : (
        <input className="input" value={value} onChange={(e) => setValue(e.target.value)} disabled={!!answered}
          aria-label="Tu respuesta" placeholder="Ej. 400, 7/2 o 2^10" autoComplete="off" />
      )}
      {!answered && <Button type="submit" disabled={!value.trim()}>Comprobar</Button>}
      {verdict && (
        <div role="status" className="enter">
          <p className={`verdict verdict--${verdict.ok ? 'ok' : 'bad'}`}>{verdict.msg ?? (done ? '¡Correcto!' : 'No es correcto.')}</p>
          {answered && <Markdown text={q.why} />}
          {!done && (
            <div className="row">
              {answered && (
                <button type="button" className="btn btn--ghost"
                  onClick={() => document.getElementById(sectionId(q.section))?.scrollIntoView({ behavior: 'smooth' })}>
                  Repasa: {q.section}
                </button>
              )}
              <button type="button" className="btn btn--ghost" onClick={retry}>Intentar de nuevo</button>
            </div>
          )}
        </div>
      )}
    </form>
  );
}

/** "Comprueba lo que aprendiste": la lección se completa al acertar todas las preguntas. */
export function Quiz({ questions, passed, right, onRight }: { questions: QuizQuestion[]; passed: boolean; right: number[]; onRight: (i: number) => void }) {
  return (
    <section className="panel quiz" aria-label="Preguntas de cierre">
      <div className="row between">
        <h2>Comprueba lo que aprendiste</h2>
        <span className={passed ? 'verdict verdict--ok' : 'muted small'}>
          {passed ? 'Cierre aprobado' : `Cierre pendiente · ${right.length} de ${questions.length}`}
        </span>
      </div>
      {questions.map((q, i) => <Question key={i} q={q} n={i + 1} solved={right.includes(i)} onOk={() => onRight(i)} />)}
    </section>
  );
}
