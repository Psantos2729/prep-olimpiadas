import type { Note } from '@/state/progress';
import { Markdown } from '@/ui/primitives/Markdown';
import { KINDS, safeUrl } from './kinds';

/** Una entrada guardada: se despliega para leerla con sus fórmulas ya dibujadas. */
export function NoteCard({ note, module, tag = module, onEdit, onDelete }: { note: Note; module?: string; tag?: string; onEdit: () => void; onDelete: () => void }) {
  const date = new Date(note.at).toLocaleDateString('es', { day: 'numeric', month: 'short', year: 'numeric' });
  return (
    <details className="note">
      <summary>
        <span className="note__name">{note.fields.name}</span>
        {tag && <span className="tag">{tag}</span>}
        <span className="muted small">{date}</span>
      </summary>
      <div className="note__body">
        {KINDS[note.kind].fields.slice(1).map((f) => {
          const v = note.fields[f.key];
          if (!v) return null;
          const url = safeUrl(v);
          return (
            <div key={f.key}>
              <p className="label">{f.label}</p>
              {f.type !== 'url' ? <Markdown text={v} user /> : f.key === 'image' && url ? (
                <img className="note__img" src={url} alt={`Imagen de ${note.fields.name}`} loading="lazy" />
              ) : url ? <a href={url} target="_blank" rel="noreferrer">{url}</a> : <p className="muted">{v}</p>}
            </div>
          );
        })}
        <div className="row note-form__actions">
          <button type="button" className="btn btn--ghost" onClick={onDelete}>{module ? 'Vaciar' : 'Borrar'}</button>
          <button type="button" className="btn btn--primary" onClick={onEdit}>Editar</button>
        </div>
      </div>
    </details>
  );
}
