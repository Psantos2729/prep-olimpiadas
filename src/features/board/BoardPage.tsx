import { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { Markdown } from '@/ui/primitives/Markdown';
import { BoardCanvas } from './BoardCanvas';
import { boardTarget } from './target';

/** La pizarra sola, para su propia ventana: título, enlace a lo que pertenece y el enunciado plegable. */
export function BoardPage() {
  const { id = '' } = useParams();
  const t = boardTarget(id);
  useEffect(() => {
    document.title = `Pizarra · ${t.title}`;
  }, [t.title]);
  // Si la abrió la app, el enlace lleva la otra ventana al problema en vez de abrir una tercera.
  const goBack = (e: React.MouseEvent) => {
    if (!window.opener || window.opener.closed) return;
    e.preventDefault();
    window.opener.location.href = `${import.meta.env.BASE_URL}${t.path.slice(1)}`;
    window.opener.focus();
  };
  return (
    <main className="board-page">
      <div className="row between">
        <span><span className="tag">{t.kind}</span> <strong>{t.title}</strong></span>
        <span className="row small">
          <a href={`${import.meta.env.BASE_URL}${t.path.slice(1)}`} onClick={goBack}>Ir al {t.kind.startsWith('Lección') ? 'texto de la lección' : 'problema'} ↗</a>
          <a href={`${import.meta.env.BASE_URL}pizarras`}>Todas tus pizarras</a>
        </span>
      </div>
      {t.statement && (
        <details>
          <summary className="small muted">Ver el enunciado</summary>
          <Markdown text={t.statement} />
        </details>
      )}
      <BoardCanvas id={id} fit />
    </main>
  );
}
