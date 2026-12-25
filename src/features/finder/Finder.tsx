import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { boardForPath } from '@/features/board/target';
import { useProgress } from '@/state/progress';
import { search, solvedProblems, theorems, type Found } from './find';
import { FoundCard } from './FoundCard';
import '@/features/notebook/notebook.css';
import './finder.css';

type Tab = 'teoremas' | 'problemas';

/** Botón (o Ctrl+K) que abre a un lado el buscador de teoremas vistos y problemas resueltos, sin salir de la página. */
export function Finder() {
  const { pathname } = useLocation();
  const progress = useProgress();
  const button = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  const [tab, setTab] = useState<Tab>('teoremas');
  const [q, setQ] = useState('');
  const [all, setAll] = useState(false); // también los teoremas que aún no ha visto

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!(e.ctrlKey || e.metaKey) || e.key.toLowerCase() !== 'k') return;
      e.preventDefault();
      setOpen((o) => !o);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);
  useEffect(() => {
    document.body.classList.toggle('has-finder', open);
    return () => document.body.classList.remove('has-finder');
  }, [open]);

  const close = () => {
    setOpen(false);
    button.current?.focus();
  };

  const module = boardForPath(pathname).match(/M\d{2}/)?.[0];
  const list = () => {
    const { seen, unseen } = theorems(progress, pathname);
    const solved = solvedProblems(progress, pathname);
    const inTab = tab === 'teoremas' ? seen : solved;
    const found = search(inTab, q, module);
    const others: Found[] = tab === 'teoremas' ? search(unseen, q, module) : [];
    const empty = q.trim() ? `Nada coincide con «${q.trim()}»${tab === 'teoremas' ? ' entre lo que ya viste' : ''}.`
      : tab === 'teoremas' ? 'Aquí aparecen los teoremas de las lecciones que vas completando.'
        : 'Aquí aparecen los problemas que vas resolviendo.';
    return (
      <>
        <div className="tabs" role="tablist" aria-label="Qué buscar">
          {([['teoremas', 'Teoremas', seen.length], ['problemas', 'Resueltos', solved.length]] as const).map(([k, label, n]) => (
            <button key={k} type="button" role="tab" aria-selected={tab === k} className={`tab ${tab === k ? 'tab--on' : ''}`} onClick={() => setTab(k)}>
              {label} <span className="note-count">{n}</span>
            </button>
          ))}
        </div>
        <input className="input" type="search" autoFocus value={q} onChange={(e) => setQ(e.target.value)}
          placeholder={tab === 'teoremas' ? 'Nombre o tema: primo…' : 'Título, tema o palabras'}
          aria-label={tab === 'teoremas' ? 'Buscar teoremas' : 'Buscar problemas resueltos'} />
        <div className="finder__list notes">
          {found.map((f) => <FoundCard key={f.id} found={f} />)}
          {!found.length && <p className="muted small" role="status">{empty}</p>}
          {others.length > 0 && (
            <label className="small muted">
              <input type="checkbox" checked={all} onChange={(e) => setAll(e.target.checked)} />{' '}
              Mostrar también {others.length === 1 ? '1 que aún no has visto' : `${others.length} que aún no has visto`}
            </label>
          )}
          {all && others.map((f) => <FoundCard key={f.id} found={f} unseen />)}
        </div>
      </>
    );
  };

  return (
    <>
      <button ref={button} type="button" className="bt finder-fab" aria-expanded={open} aria-label="Buscar teoremas y problemas resueltos"
        title="Buscar teoremas y problemas resueltos (Ctrl+K)" onClick={() => setOpen(!open)}>
        <svg viewBox="0 0 24 24" width={24} height={24} aria-hidden="true"><path d="M10 4a6 6 0 100 12 6 6 0 100-12M15 15l6 6" /></svg>
        <span className="finder-fab__text">Buscar</span>
      </button>
      {open && (
        <aside className="finder panel enter" aria-label="Buscador" onKeyDown={(e) => e.key === 'Escape' && close()}>
          <div className="row between">
            <strong className="small">Teoremas y problemas</strong>
            <button type="button" className="bt" aria-label="Cerrar el buscador" title="Cerrar (Esc)" onClick={close}>✕</button>
          </div>
          {list()}
        </aside>
      )}
    </>
  );
}
