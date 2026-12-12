import { useState } from 'react';
import type { Note } from '@/state/progress';
import { NoteCard } from './NoteCard';
import { MISTAKE_TYPES, isMistake, mistakePending, matches } from './kinds';

const PENDING = 'Por escribir';

/** Cuaderno de errores: los problemas que fallaste, por tipo de error. Los que faltan por escribir van primero. */
export function ErrorsView({ notes, q, onEdit, onDelete }: {
  notes: Note[];
  q: string;
  onEdit: (n: Note) => void;
  onDelete: (n: Note) => void;
}) {
  const [filter, setFilter] = useState('');
  const all = notes.filter(isMistake);
  const count = (f: string) => all.filter((n) => (f === PENDING ? mistakePending(n) : n.fields.mistakeType === f)).length;
  const chips = [PENDING, ...MISTAKE_TYPES].filter((f) => count(f) > 0);
  const rows = all
    .filter((n) => !filter || (filter === PENDING ? mistakePending(n) : n.fields.mistakeType === filter))
    .filter((n) => matches(n, q))
    .sort((a, b) => Number(mistakePending(b)) - Number(mistakePending(a)));

  if (!all.length)
    return <p className="muted center note-empty">Aquí llegan los problemas que falles, para que escribas por qué te equivocaste. Todavía no hay ninguno.</p>;
  return (
    <>
      <div className="row" role="group" aria-label="Filtrar por tipo de error">
        {['', ...chips].map((f) => (
          <button key={f} type="button" aria-pressed={filter === f} className={`tab ${filter === f ? 'tab--on' : ''}`} onClick={() => setFilter(f)}>
            {f || 'Todos'} <span className="note-count">{f ? count(f) : all.length}</span>
          </button>
        ))}
      </div>
      <div className="notes">
        {rows.map((n) => (
          <NoteCard key={n.id} note={n} tag={mistakePending(n) ? 'por escribir' : n.fields.mistakeType}
            onEdit={() => onEdit(n)} onDelete={() => onDelete(n)} />
        ))}
      </div>
    </>
  );
}
