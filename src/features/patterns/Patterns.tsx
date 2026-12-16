import { useMemo, useState } from 'react';
import { Button } from '@/ui/primitives/Button';
import { Panel } from '@/ui/primitives/Panel';
import { compile, factor, short } from './expr';
import '@/features/visual/visual.css';

const EXAMPLES = ['2^n + 1', 'n^2 + n + 41', 'n! + 1', '(n^3 - n) / 6'];

/** Buscador de patrones: tabla de una expresión en n con diferencias, factores y restos, para conjeturar. */
export function Patterns() {
  const [open, setOpen] = useState(false);
  const [src, setSrc] = useState(EXAMPLES[0]);
  const [from, setFrom] = useState(1);
  const [to, setTo] = useState(20);
  const [mod, setMod] = useState('');

  const table = useMemo(() => {
    try {
      const f = compile(src);
      const m = /^\d+$/.test(mod) && mod !== '0' ? BigInt(mod) : null;
      let prev: bigint | null = null;
      const rows = [];
      for (let n = from; n <= Math.min(to, from + 59); n++) {
        try {
          const v = f(BigInt(n));
          rows.push({ n, v: short(v), d: prev === null ? '' : short(v - prev), f: factor(v) ?? 'grande', r: m ? String(((v % m) + m) % m) : '' });
          prev = v;
        } catch (e) {
          rows.push({ n, v: (e as Error).message, d: '', f: '', r: '' });
          prev = null;
        }
      }
      return { rows, m };
    } catch (e) {
      return { error: (e as Error).message };
    }
  }, [src, from, to, mod]);

  if (!open) return <Button variant="ghost" className="board-open" onClick={() => setOpen(true)}>Buscar patrones</Button>;
  return (
    <Panel className="enter">
      <div className="row between">
        <strong>Buscar patrones</strong>
        <Button variant="ghost" onClick={() => setOpen(false)}>Cerrar</Button>
      </div>
      <p className="muted small">
        Escribe una expresión en n (se vale 2n, n(n+1), ^, !, / y %) y mira la tabla. Sirve para conjeturar; la
        demostración sigue siendo tuya.
      </p>
      <div className="row small">
        <input className="input" aria-label="Expresión en n" value={src} onChange={(e) => setSrc(e.target.value)} style={{ flex: '1 1 220px' }} />
        <label>n de <input className="input" type="number" aria-label="Desde" value={from} min={-1000} max={1000}
          onChange={(e) => setFrom(Number(e.target.value) || 0)} style={{ width: 84 }} /></label>
        <label>a <input className="input" type="number" aria-label="Hasta" value={to} min={-1000} max={1000}
          onChange={(e) => setTo(Number(e.target.value) || 0)} style={{ width: 84 }} /></label>
        <label>resto mód <input className="input" inputMode="numeric" aria-label="Módulo" placeholder="—" value={mod}
          onChange={(e) => setMod(e.target.value.trim())} style={{ width: 72 }} /></label>
      </div>
      <div className="row small">
        {EXAMPLES.map((x) => <button key={x} type="button" className="tag" onClick={() => setSrc(x)}>{x}</button>)}
      </div>
      {'error' in table ? (
        <p role="status" className="verdict verdict--bad">{table.error}</p>
      ) : (
        <div className="viz-table">
          <table>
            <thead>
              <tr><th>n</th><th>valor</th><th>diferencia</th><th>factores</th>{table.m && <th>mód {String(table.m)}</th>}</tr>
            </thead>
            <tbody>
              {table.rows.map((r) => (
                <tr key={r.n}><td>{r.n}</td><td>{r.v}</td><td>{r.d}</td><td>{r.f}</td>{table.m && <td>{r.r}</td>}</tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </Panel>
  );
}
