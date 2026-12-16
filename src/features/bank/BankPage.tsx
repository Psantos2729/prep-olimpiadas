import { useState } from 'react';
import { Link } from 'react-router-dom';
import { BANK, COMPETITIONS, filterBank, LEVELS, TOPICS, type BankFilter, type Topic } from '@/content/bank';
import { useProgress } from '@/state/progress';
import { Button } from '@/ui/primitives/Button';
import { BankItem } from './BankItem';

/** Banco de olimpiadas pasadas, filtrable por competencia, tema y dificultad. Abierto desde el inicio. */
export function BankPage() {
  const { problems } = useProgress();
  const [f, setF] = useState<BankFilter>({});
  const [open, setOpen] = useState<string | null>(() => new URLSearchParams(window.location.search).get('abrir')); // ?abrir=<id> desde una pizarra
  const solved = (id: string) => !!problems[id]?.solved;
  const list = filterBank(BANK, f, solved);
  const used = [...new Set(BANK.map((p) => p.competition))];
  const random = () => setOpen(list[Math.floor(Math.random() * list.length)].id);

  return (
    <main className="col">
      <h1 className="display">Banco de olimpiadas</h1>
      <p className="muted">
        Problemas de competencias reales, para practicar con la presión de verdad. Las pistas van por niveles; el
        último te lleva a la discusión del problema en AoPS, donde están las soluciones.
      </p>
      <Link to="/simulacro" className="btn btn--primary" style={{ alignSelf: 'flex-start' }}>Hacer un simulacro con reloj →</Link>
      <div className="row">
        <select className="input" aria-label="Competencia" value={f.competition ?? ''}
          onChange={(e) => setF({ ...f, competition: e.target.value || undefined })}>
          <option value="">Todas las competencias</option>
          {used.map((c) => <option key={c} value={c}>{COMPETITIONS[c] ?? c}</option>)}
        </select>
        <select className="input" aria-label="Tema" value={f.topic ?? ''}
          onChange={(e) => setF({ ...f, topic: (e.target.value || undefined) as Topic | undefined })}>
          <option value="">Todos los temas</option>
          {Object.entries(TOPICS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
        </select>
        <select className="input" aria-label="Dificultad" value={f.level ?? ''}
          onChange={(e) => setF({ ...f, level: Number(e.target.value) || undefined })}>
          <option value="">Toda dificultad</option>
          {[1, 2, 3, 4].map((l) => <option key={l} value={l}>{LEVELS[l]}</option>)}
        </select>
      </div>
      <div className="row between">
        <label className="row small">
          <input type="checkbox" checked={!!f.pending} onChange={(e) => setF({ ...f, pending: e.target.checked })} /> solo sin resolver
        </label>
        <span className="muted small">{list.length} de {BANK.length}</span>
        <Button onClick={random} disabled={!list.length}>Sorpréndeme</Button>
      </div>
      {!list.length && <p className="muted">Nada con ese filtro.</p>}
      <ul className="items">
        {list.map((p) => (
          <li key={p.id}>
            {open === p.id ? (
              <BankItem p={p} />
            ) : (
              <a href={`#${p.id}`} onClick={(e) => { e.preventDefault(); setOpen(p.id); }}>
                <span>{p.competition} {p.year} · P{p.number} <span className="muted small">· {TOPICS[p.topic]} · {LEVELS[p.level]}</span></span>
                {solved(p.id) && <span className="ok">✓</span>}
              </a>
            )}
          </li>
        ))}
      </ul>
    </main>
  );
}
