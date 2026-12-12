import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useProgress, type Note } from '@/state/progress';
import { Button } from '@/ui/primitives/Button';
import { Markdown } from '@/ui/primitives/Markdown';
import { BLANKS, blankNote } from './blanks';
import { KINDS, matches, mistakePending } from './kinds';
import { ErrorsView } from './ErrorsView';
import { NoteCard } from './NoteCard';
import { NoteForm } from './NoteForm';
import './notebook.css';

const TABS = Object.keys(KINDS) as Note['kind'][];

/** Cuaderno personal: teoremas, conceptos y problemas. Los teoremas y conceptos de los módulos ya vienen como títulos por llenar. */
export function NotebookPage() {
  const { notes, saveNote, deleteNote } = useProgress();
  const [params] = useSearchParams();
  const linked = notes.find((n) => n.id === params.get('editar')); // viene de "llenar en el cuaderno" al terminar un problema
  const [kind, setKind] = useState<Note['kind']>(linked?.kind ?? 'theorem');
  const [errors, setErrors] = useState(!linked && params.get('ver') === 'errores'); // pestaña Errores: vista de los problemas fallados
  const [editing, setEditing] = useState<Note | null>(linked ?? null);
  const [q, setQ] = useState('');
  const mine = notes.filter((n) => n.kind === kind);
  const byId = new Map(mine.map((n) => [n.id, n]));
  const blanks = BLANKS[kind];
  const own = mine.filter((n) => !blanks.some((b) => b.id === n.id)); // las que no salen de la lista: arriba, la más nueva primero
  const rows = [
    ...own.map((note) => ({ note, module: '' })),
    ...blanks.map((b) => ({ note: byId.get(b.id) ?? blankNote(b), module: b.module })),
  ].filter((r) => matches(r.note, q));
  const filled = blanks.filter((b) => byId.has(b.id)).length;
  const { label, one } = KINDS[kind];

  function open(n: Note) {
    setEditing(n);
    window.scrollTo(0, 0);
  }
  function remove(n: Note) {
    const blank = BLANKS[n.kind].some((b) => b.id === n.id);
    if (window.confirm(blank ? `¿Vaciar «${n.fields.name}»? El título se queda en la lista.` : `¿Borrar «${n.fields.name}» del cuaderno?`))
      deleteNote(n.id);
  }

  return (
    <main className="col">
      <h1 className="display">Cuaderno</h1>
      <Markdown className="muted" text="Lo que vas aprendiendo, con tus palabras. El botón Σ inserta una fórmula: escribe LaTeX entre los signos, como $a^2+b^2=c^2$." />
      <div className="tabs" role="tablist" aria-label="Sección del cuaderno">
        {TABS.map((k) => (
          <button key={k} type="button" role="tab" aria-selected={!errors && k === kind} className={`tab ${!errors && k === kind ? 'tab--on' : ''}`}
            onClick={() => { setKind(k); setErrors(false); setEditing(null); }}>
            {KINDS[k].label} <span className="note-count">{notes.filter((n) => n.kind === k).length}</span>
          </button>
        ))}
        <button type="button" role="tab" aria-selected={errors} className={`tab ${errors ? 'tab--on' : ''}`}
          onClick={() => { setErrors(true); setEditing(null); }}>
          Errores <span className="note-count">{notes.filter(mistakePending).length || ''}</span>
        </button>
      </div>

      {editing ? (
        <NoteForm key={editing.id} note={editing} onSave={(n) => { saveNote(n); setEditing(null); }} onCancel={() => setEditing(null)} />
      ) : (
        <div className="row between">
          <input className="input note-search" type="search" value={q} placeholder={`Buscar en ${errors ? 'errores' : label.toLowerCase()}`}
            aria-label={`Buscar en ${errors ? 'errores' : label.toLowerCase()}`} onChange={(e) => setQ(e.target.value)} />
          {!errors && <Button onClick={() => open({ id: crypto.randomUUID(), kind, fields: {}, at: '' })}>+ Nuevo {one}</Button>}
        </div>
      )}

      {errors ? (
        !editing && <ErrorsView notes={notes} q={q} onEdit={open} onDelete={remove} />
      ) : (<>
      {blanks.length > 0 && (
        <p className="muted small">Llenaste {filled} de {blanks.length} {label.toLowerCase()} de los módulos. Toca uno para llenarlo.</p>
      )}
      {kind === 'problem' && !mine.length && !editing && (
        <p className="muted center note-empty">Cada problema que termines aparece aquí solo, listo para anotar qué intentaste y en qué fallaste.</p>
      )}
      {q && !rows.length && <p className="muted">Nada coincide con «{q}».</p>}
      <div className="notes">
        {rows.map(({ note, module }) =>
          note.at ? (
            <NoteCard key={note.id} note={note} module={module} onEdit={() => open(note)} onDelete={() => remove(note)} />
          ) : (
            <button key={note.id} type="button" className="note note--blank" onClick={() => open(note)}>
              <span className="note__name">{note.fields.name}</span>
              <span className="tag">{module}</span>
              <span className="note__fill">llenar</span>
            </button>
          ),
        )}
      </div>
      </>)}
    </main>
  );
}
