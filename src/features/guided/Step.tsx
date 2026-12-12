import { useState } from 'react';
import type { GuidedStep } from '@/content/guided';
import { isRight, shuffled } from '@/features/lesson/Quiz';
import { Button } from '@/ui/primitives/Button';
import { Markdown } from '@/ui/primitives/Markdown';

/** Un paso: respondes, si fallas ves la pista y reintentas; tras dos fallos puedes ver la respuesta. */
export function Step({ step, n, total, onDone }: { step: GuidedStep; n: number; total: number; onDone: (missed: boolean) => void }) {
  const [order, setOrder] = useState(() => shuffled(step.options?.length ?? 0));
  const [value, setValue] = useState('');
  const [misses, setMisses] = useState(0);
  const [msg, setMsg] = useState<string>();
  const [done, setDone] = useState<'ok' | 'shown'>();

  function finish(how: 'ok' | 'shown') {
    setDone(how);
    onDone(misses > 0 || how === 'shown');
  }
  function check() {
    try {
      if (isRight(step, value)) return finish('ok');
      setMisses(misses + 1);
      setMsg(undefined);
      if (step.options) {
        setValue('');
        setOrder(shuffled(step.options.length));
      }
    } catch (e) {
      setMsg(`No entiendo la respuesta: ${(e as Error).message}.`);
    }
  }
  const answer = step.options ? step.options[Number(step.answer)] : `$${step.answer}$`;

  return (
    <form className="quiz__q enter" onSubmit={(e) => { e.preventDefault(); check(); }}>
      <div className="row"><span className="quiz__n">{n}</span><span className="muted small">Paso {n} de {total}</span></div>
      <Markdown text={step.q} />
      {step.options ? (
        <fieldset className="choices" disabled={!!done} style={{ border: 0, padding: 0, margin: 0 }}>
          <legend className="sr-only">Opciones</legend>
          {order.map((k) => (
            <label key={k} className="choice">
              <input type="radio" name={`paso${n}`} value={k} checked={value === String(k)} onChange={() => setValue(String(k))} />
              <Markdown text={step.options![k]} className="" />
            </label>
          ))}
        </fieldset>
      ) : (
        <input className="input" value={value} onChange={(e) => setValue(e.target.value)} disabled={!!done}
          aria-label="Tu respuesta" placeholder="Ej. 12, 7/2 o 2^10" autoComplete="off" />
      )}
      {!done && (
        <div className="row">
          <Button type="submit" disabled={!value.trim()}>Comprobar</Button>
          {misses >= 2 && <Button variant="ghost" onClick={() => finish('shown')}>Muéstrame la respuesta</Button>}
        </div>
      )}
      <div role="status">
        {msg && <p className="verdict verdict--bad">{msg}</p>}
        {!done && misses > 0 && (
          <div className="hint enter">
            <p className="verdict verdict--bad">Todavía no{misses > 1 ? ` (${misses} intentos)` : ''}.</p>
            <strong className="warn small">Pista</strong>
            <Markdown text={step.hint} />
          </div>
        )}
        {done && (
          <div className="enter">
            <p className={`verdict verdict--${done === 'ok' ? 'ok' : 'bad'}`}>{done === 'ok' ? '¡Bien!' : 'La respuesta era:'}</p>
            {done === 'shown' && <Markdown text={answer} />}
            <Markdown text={step.why} />
          </div>
        )}
      </div>
    </form>
  );
}
