import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useProgress } from '@/state/progress';
import { Button } from '@/ui/primitives/Button';
import { MISTAKE_TYPES } from './kinds';
import './notebook.css';

/** Cajita del cuaderno de errores, al fallar un problema: tipo de error, por qué y qué harás distinto. */
export function MistakeBox({ noteId }: { noteId: string }) {
  const { notes, saveNote } = useProgress();
  const note = notes.find((n) => n.id === noteId);
  const [type, setType] = useState(note?.fields.mistakeType ?? '');
  const [why, setWhy] = useState(note?.fields.mistakes ?? '');
  const [better, setBetter] = useState(note?.fields.better ?? '');
  const [saved, setSaved] = useState(false);
  if (!note) return null;

  function save(e: React.FormEvent) {
    e.preventDefault();
    if (!note) return;
    const fields = { ...note.fields, mistakeType: type, mistakes: why.trim(), better: better.trim() };
    saveNote({ ...note, fields: Object.fromEntries(Object.entries(fields).filter(([, v]) => v)), at: new Date().toISOString() });
    setSaved(true);
  }

  return (
    <form className="panel note-form enter" onSubmit={save}>
      <strong className="note-form__title">¿Por qué te equivocaste?</strong>
      <p className="muted small">Escribirlo ahora, con el error fresco, es lo que hace que no lo repitas.</p>
      <div className="row" role="group" aria-label="Tipo de error">
        {MISTAKE_TYPES.map((t) => (
          <button key={t} type="button" aria-pressed={type === t} className={`tab ${type === t ? 'tab--on' : ''}`}
            onClick={() => { setType(type === t ? '' : t); setSaved(false); }}>{t}</button>
        ))}
      </div>
      <div className="note-field">
        <label className="label" htmlFor={`why-${noteId}`}>Por qué me equivoqué</label>
        <textarea id={`why-${noteId}`} className="input note-input" value={why} placeholder="¿En qué paso fallé y por qué? Ej. olvidé que $n$ podía ser $0$."
          onChange={(e) => { setWhy(e.target.value); setSaved(false); }} />
      </div>
      <div className="note-field">
        <label className="label" htmlFor={`better-${noteId}`}>Qué haré distinto</label>
        <textarea id={`better-${noteId}`} className="input note-input" value={better} placeholder="Ej. probar siempre los casos pequeños antes de generalizar."
          onChange={(e) => { setBetter(e.target.value); setSaved(false); }} />
      </div>
      <div className="row note-form__actions">
        {saved && <Link className="small ok" to="/cuaderno?ver=errores">✓ Guardado en tu cuaderno de errores →</Link>}
        <Button type="submit" disabled={!why.trim() && !type}>Guardar</Button>
      </div>
    </form>
  );
}
