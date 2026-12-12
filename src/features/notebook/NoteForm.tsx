import { useLayoutEffect, useRef, useState } from 'react';
import type { Note } from '@/state/progress';
import { Button } from '@/ui/primitives/Button';
import { Markdown } from '@/ui/primitives/Markdown';
import { KINDS, withFormula, type Field } from './kinds';

/** Formulario de una entrada del cuaderno. Una entrada sin fecha (`at`) aún no está guardada. */
export function NoteForm({ note, onSave, onCancel }: {
  note: Note;
  onSave: (n: Note) => void;
  onCancel: () => void;
}) {
  const { kind } = note;
  const { one, fields } = KINDS[kind];
  const [values, setValues] = useState<Record<string, string>>(note.fields);
  const set = (key: string, v: string) => setValues((s) => ({ ...s, [key]: v }));
  const name = values.name?.trim() ?? '';

  function save(e: React.FormEvent) {
    e.preventDefault();
    if (!name) return;
    const clean = Object.fromEntries(Object.entries(values).filter(([, v]) => v.trim()));
    onSave({ id: note.id, kind, fields: clean, at: new Date().toISOString() });
  }

  return (
    <form className="panel note-form enter" onSubmit={save}>
      <strong className="note-form__title">{note.at ? `Editar ${one}` : note.fields.name ? `Llenar ${one}` : `Nuevo ${one}`}</strong>
      {fields.map((f, i) =>
        f.type === 'long' ? (
          <LongField key={f.key} field={f} value={values[f.key] ?? ''} onChange={(v) => set(f.key, v)} />
        ) : f.type === 'choice' ? (
          <label key={f.key} className="note-field">
            <span className="label">{f.label}</span>
            <select className="input" value={values[f.key] ?? ''} onChange={(e) => set(f.key, e.target.value)}>
              <option value="">{f.hint}</option>
              {f.options?.map((o) => <option key={o}>{o}</option>)}
            </select>
          </label>
        ) : (
          <label key={f.key} className="note-field">
            <span className="label">{f.label}</span>
            <input className="input" type={f.type === 'url' ? 'url' : 'text'} value={values[f.key] ?? ''}
              placeholder={f.hint} autoFocus={i === 0} required={i === 0} onChange={(e) => set(f.key, e.target.value)} />
          </label>
        ),
      )}
      <div className="row note-form__actions">
        <Button variant="ghost" onClick={onCancel}>Cancelar</Button>
        <Button type="submit" disabled={!name}>Guardar</Button>
      </div>
    </form>
  );
}

/** Área de texto con botón para insertar una fórmula y vista previa cuando hay fórmulas. */
function LongField({ field, value, onChange }: { field: Field; value: string; onChange: (v: string) => void }) {
  const ref = useRef<HTMLTextAreaElement>(null);
  const cursor = useRef<number | null>(null); // dónde dejar el cursor tras insertar, ya con el texto nuevo

  useLayoutEffect(() => {
    if (cursor.current === null || !ref.current) return;
    ref.current.setSelectionRange(cursor.current, cursor.current);
    cursor.current = null;
  });

  function addFormula() {
    const el = ref.current;
    if (!el) return;
    const next = withFormula(value, el.selectionStart, el.selectionEnd);
    el.focus();
    cursor.current = next.cursor;
    onChange(next.text);
  }

  return (
    <div className="note-field">
      <label className="label" htmlFor={`f-${field.key}`}>{field.label}</label>
      <textarea id={`f-${field.key}`} ref={ref} className="input note-input" value={value} placeholder={field.hint}
        onChange={(e) => onChange(e.target.value)} />
      <div className="row">
        <button type="button" className="tab note-sigma" onMouseDown={(e) => e.preventDefault()} onClick={addFormula} title="Inserta $…$; escribe LaTeX dentro">
          Σ Fórmula
        </button>
      </div>
      {value.includes('$') && <Markdown text={value} user className="prose preview" />}
    </div>
  );
}
