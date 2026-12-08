import { useState } from 'react';
import { useProgress, type Note } from '@/state/progress';
import { Button } from '@/ui/primitives/Button';
import { Markdown } from '@/ui/primitives/Markdown';
import { KINDS, matches } from './kinds';
import { NoteCard } from './NoteCard';
import { NoteForm } from './NoteForm';
import './notebook.css';

const TABS = Object.keys(KINDS) as Note['kind'][];

/** Cuaderno personal: teoremas, conceptos y problemas que vas aprendiendo. Se guarda con el resto del avance. */
export function NotebookPage() {
  const { notes, saveNote, deleteNote } = useProgress();
  const [kind, setKind] = useState<Note['kind']>('theorem');
  const [editing, setEditing] = useState<string | null>(null); // id, 'new' o nada
  const [q, setQ] = useState('');
  const mine = notes.filter((n) => n.kind === kind);
  const list = mine.filter((n) => matches(n, q));
  const { label, one } = KINDS[kind];

  function remove(n: Note) {
    if (window.confirm(`¿Borrar «${n.fields.name}» del cuaderno?`)) deleteNote(n.id);
  }

  return (
    <main className="col">
      <h1 className="display">Cuaderno</h1>
      <Markdown className="muted" text="Lo que vas aprendiendo, con tus palabras. El botón Σ inserta una fórmula: escribe LaTeX entre los signos, como $a^2+b^2=c^2$." />
      <div className="tabs" role="tablist" aria-label="Sección del cuaderno">
        {TABS.map((k) => (
          <button key={k} type="button" role="tab" aria-selected={k === kind} className={`tab ${k === kind ? 'tab--on' : ''}`}
            onClick={() => { setKind(k); setEditing(null); }}>
            {KINDS[k].label} <span className="note-count">{notes.filter((n) => n.kind === k).length}</span>
          </button>
        ))}
      </div>

      {editing ? (
        <NoteForm key={editing} kind={kind} note={notes.find((n) => n.id === editing)}
          onSave={(n) => { saveNote(n); setEditing(null); }} onCancel={() => setEditing(null)} />
      ) : (
        <div className="row between">
          <input className="input note-search" type="search" value={q} placeholder={`Buscar en ${label.toLowerCase()}`}
            aria-label={`Buscar en ${label.toLowerCase()}`} onChange={(e) => setQ(e.target.value)} />
          <Button onClick={() => setEditing('new')}>+ Nuevo {one}</Button>
        </div>
      )}

      {!mine.length && !editing && (
        <p className="muted center note-empty">Aún no has guardado ningún {one}. Empieza con el que más te costó hoy.</p>
      )}
      {mine.length > 0 && !list.length && <p className="muted">Nada coincide con «{q}».</p>}
      <div className="notes">
        {list.map((n) => (
          <NoteCard key={n.id} note={n} onEdit={() => { setEditing(n.id); window.scrollTo(0, 0); }} onDelete={() => remove(n)} />
        ))}
      </div>
    </main>
  );
}
