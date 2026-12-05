import { Button } from '@/ui/primitives/Button';
import { Markdown } from '@/ui/primitives/Markdown';

/** Pistas escalonadas: se abren de una en una, de la más vaga a la más concreta. */
export function Hints({ hints, shown, onShow }: { hints: string[]; shown: number; onShow: () => void }) {
  if (hints.length === 0) return null;
  return (
    <div className="prose">
      {hints.slice(0, shown).map((h, k) => (
        <div key={k} className="hint enter">
          <strong className="warn small">Pista {k + 1}</strong>
          <Markdown text={h} />
        </div>
      ))}
      {shown < hints.length && (
        <Button variant="ghost" onClick={onShow}>
          Ver pista {shown + 1} de {hints.length}
        </Button>
      )}
    </div>
  );
}
