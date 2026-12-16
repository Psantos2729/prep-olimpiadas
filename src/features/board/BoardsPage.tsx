import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/ui/primitives/Button';
import { boardStore, exportBoards } from './store';
import { render, type Scene } from './scene';
import { SHEET, W } from './draw';
import { boardTarget, openBoardWindow } from './target';
import './board.css';

/** Todas tus pizarras, ordenadas por lección o problema, con miniatura y enlaces. */
export function BoardsPage() {
  const [all, setAll] = useState<Record<string, Scene> | null>(null);
  const [tick, refresh] = useState(0);
  useEffect(() => {
    exportBoards(boardStore()).then(setAll, () => setAll({}));
  }, [tick]);
  const remove = (id: string, title: string) => {
    if (!window.confirm(`¿Borrar la pizarra de «${title}»?`)) return;
    void boardStore().del(id).then(() => refresh((n) => n + 1));
  };
  const boards = Object.entries(all ?? {}).map(([id, scene]) => ({ id, scene, t: boardTarget(id) })).sort((a, b) => a.id.localeCompare(b.id));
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
        {boards.map(({ id, scene, t }) => (
          <li key={id} className="row board-row">
            <Thumb scene={scene} title={t.title} />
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

const THUMB = 0.15;
/** Miniatura: la primera hoja, pintada de los trazos. */
function Thumb({ scene, title }: { scene: Scene; title: string }) {
  const c = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    if (c.current) render(c.current, scene, THUMB);
  }, [scene]);
  return <canvas ref={c} className="board-thumb" width={W * THUMB} height={SHEET * THUMB} role="img" aria-label={`Pizarra de ${title}`} />;
}
