import { useState } from 'react';
import type { Section } from '@/lib/examples';
import { Markdown } from '@/ui/primitives/Markdown';

/** Ejemplos trabajados en pestañas: uno a la vez, con "anterior / siguiente" al final. */
export function Examples({ examples }: { examples: Section[] }) {
  const [i, setI] = useState(0);
  const ex = examples[i];
  return (
    <section className="examples" aria-label="Ejemplos trabajados">
      <div className="tabs" role="tablist">
        {examples.map((e, k) => (
          <button key={e.title} role="tab" type="button" aria-selected={k === i} title={e.title}
            className={`tab ${k === i ? 'tab--on' : ''}`} onClick={() => setI(k)}>
            Ejemplo {k + 1}
          </button>
        ))}
      </div>
      <div className="panel example" role="tabpanel">
        <h2 className="example__title">{ex.title}</h2>
        <Markdown text={ex.body} />
        <div className="row between">
          <button type="button" className="btn btn--ghost" disabled={i === 0} onClick={() => setI(i - 1)}>← anterior</button>
          <span className="muted small">{i + 1} / {examples.length}</span>
          <button type="button" className="btn btn--ghost" disabled={i === examples.length - 1} onClick={() => setI(i + 1)}>
            siguiente →
          </button>
        </div>
      </div>
    </section>
  );
}
