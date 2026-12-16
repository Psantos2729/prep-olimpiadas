import { useState } from 'react';
import { BY_TOPIC, GENERAL, TOPIC_NAMES } from '@/content/stuck';
import type { Topic } from '@/content/bank';
import { Button } from '@/ui/primitives/Button';
import { Panel } from '@/ui/primitives/Panel';

/** «Estoy trabado»: estrategias generales y del tema para marcar lo que ya probaste. No es pista: no resta. */
export function Stuck({ topic }: { topic: Topic | null }) {
  const [open, setOpen] = useState(false);
  const [tried, setTried] = useState<string[]>([]);
  if (!open) return <Button variant="ghost" className="board-open" onClick={() => setOpen(true)}>Estoy trabado</Button>;

  const list = (title: string, items: string[]) => (
    <div className="tool-list">
      <strong className="small accent">{title}</strong>
      {items.map((s) => (
        <label key={s} className={`small ${tried.includes(s) ? 'muted' : ''}`}>
          <input type="checkbox" checked={tried.includes(s)}
            onChange={() => setTried(tried.includes(s) ? tried.filter((x) => x !== s) : [...tried, s])} />{' '}
          {s}
        </label>
      ))}
    </div>
  );
  return (
    <Panel className="enter">
      <div className="row between">
        <strong>Estoy trabado</strong>
        <Button variant="ghost" onClick={() => setOpen(false)}>Cerrar</Button>
      </div>
      <p className="muted small">Elige una que no hayas probado y dale 10 minutos. Esto no es pista: no resta.</p>
      {list('Para cualquier problema', GENERAL)}
      {topic && list(TOPIC_NAMES[topic], BY_TOPIC[topic])}
    </Panel>
  );
}
