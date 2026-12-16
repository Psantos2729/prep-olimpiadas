import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/ui/primitives/Button';
import { blobToDataUrl, boardStore, dataUrlToBlob, exportBoards, migrateLocal } from './store';
import { boardTarget, openBoardWindow } from './target';
import './board.css';

/** Todas tus pizarras, ordenadas por lección o problema, con miniatura y enlaces. */
export function BoardsPage() {
  const [all, setAll] = useState<Record<string, string> | null>(null);
  const [tick, refresh] = useState(0);
  useEffect(() => {
    migrateLocal(boardStore(), dataUrlToBlob)
      .then(() => exportBoards(boardStore(), blobToDataUrl))
      .then(setAll, () => setAll({}));
  }, [tick]);
  const remove = (id: string, title: string) => {
    if (!window.confirm(`¿Borrar la pizarra de «${title}»?`)) return;
    void boardStore().del(id).then(() => refresh((n) => n + 1));
  };
  const boards = Object.entries(all ?? {}).map(([id, png]) => ({ id, png, t: boardTarget(id) })).sort((a, b) => a.id.localeCompare(b.id));
  return (
    <main className="col">
      <h1 className="display">Pizarras</h1>
      <p className="muted">
        Cada lección y cada problema tiene su pizarra. Puedes abrirla debajo del enunciado, a un lado o en otra
        ventana; las ventanas abiertas se ponen al día solas cuando dibujas. Se guardan en la base de datos de este
        navegador y entran al respaldo.
      </p>
      {all && boards.length === 0 && <p className="muted">Aún no has dibujado en ninguna pizarra.</p>}
      <ul className="items">
        {boards.map(({ id, png, t }) => (
          <li key={id} className="row board-row">
            <img className="board-thumb" src={png} alt={`Pizarra de ${t.title}`} />
            <span style={{ flex: 1 }}>
              <span className="tag">{t.kind}</span> <Link to={t.path}>{t.title}</Link>
            </span>
            <Button variant="ghost" onClick={() => openBoardWindow(id)}>Abrir ↗</Button>
            <button type="button" className="bt" aria-label={`Borrar la pizarra de ${t.title}`} title="Borrar" onClick={() => remove(id, t.title)}>🗑</button>
          </li>
        ))}
      </ul>
    </main>
  );
}
