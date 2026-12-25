import { useState } from 'react';
import { Link } from 'react-router-dom';
import { KINDS } from '@/features/notebook/kinds';
import { Button } from '@/ui/primitives/Button';
import { Markdown } from '@/ui/primitives/Markdown';
import type { Found } from './find';

/** Lo que el alumno escribió: sin el título, el enunciado ni la solución, que ya se ven arriba. */
const OWN_FIELDS = ['use', 'example', 'tried', 'mistakes', 'better'];

/** Un resultado: se despliega ahí mismo, sin salir de la lección o el problema. */
export function FoundCard({ found: f, unseen = false }: { found: Found; unseen?: boolean }) {
  const [open, setOpen] = useState(false); // las fórmulas se dibujan solo al abrirlo
  const [solution, setSolution] = useState(false);
  const isTheorem = f.path.startsWith('/leccion/');
  const own = f.note ? KINDS[f.note.kind].fields.filter((x) => OWN_FIELDS.includes(x.key) && f.note!.fields[x.key]?.trim()) : [];
  return (
    <details className="note" onToggle={(e) => setOpen(e.currentTarget.open)}>
      <summary>
        <span className="note__name">{f.title}</span>
        {unseen && <span className="small warn">no visto</span>}
        <span className="tag">{f.tag}</span>
      </summary>
      {open && (
        <div className="note__body">
          <Markdown text={f.text} user={f.mine} />
          {own.map((x) => (
            <div key={x.key}>
              <p className="label">Tu cuaderno · {x.label}</p>
              <Markdown text={f.note!.fields[x.key]} user />
            </div>
          ))}
          {f.solution && (solution ? (
            <div className="hint">
              <strong className="warn small">Solución</strong>
              <Markdown text={f.solution} />
            </div>
          ) : (
            <Button variant="ghost" onClick={() => setSolution(true)}>Ver la solución</Button>
          ))}
          {/* En otra pestaña: aquí se perdería lo que llevas escrito. */}
          <Link className="small" to={f.path} target="_blank">
            {f.mine ? 'Abrir en el cuaderno' : isTheorem ? 'Abrir su lección' : 'Abrir el problema'} ↗
          </Link>
        </div>
      )}
    </details>
  );
}
