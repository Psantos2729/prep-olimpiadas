import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/ui/primitives/Button';
import { Panel } from '@/ui/primitives/Panel';
import { BoardCanvas } from './BoardCanvas';
import { openBoardWindow } from './target';

type Mode = 'cerrada' | 'aqui' | 'lado';

/**
 * Pizarra de un problema o lección: debajo del enunciado, en un panel fijo a la derecha (computadora) o en
 * otra ventana. Las tres muestran el mismo dibujo y se sincronizan.
 */
export function Board({ problemId }: { problemId: string }) {
  const [mode, setMode] = useState<Mode>('cerrada');
  useEffect(() => {
    document.body.classList.toggle('has-dock', mode === 'lado');
    return () => document.body.classList.remove('has-dock');
  }, [mode]);

  const head = (
    <div className="row between">
      <strong>Pizarra</strong>
      <span className="row">
        {mode === 'aqui' && <Button variant="ghost" className="dock-only" onClick={() => setMode('lado')}>Poner a un lado</Button>}
        {mode === 'lado' && <Button variant="ghost" onClick={() => setMode('aqui')}>Poner abajo</Button>}
        <Button variant="ghost" onClick={() => { openBoardWindow(problemId); setMode('cerrada'); }}>Otra ventana ↗</Button>
        <Button variant="ghost" onClick={() => setMode('cerrada')}>Cerrar</Button>
      </span>
    </div>
  );

  if (mode === 'cerrada')
    return (
      <span className="row">
        <Button variant="ghost" onClick={() => setMode('aqui')}>Pizarra</Button>
        <Button variant="ghost" className="dock-only" onClick={() => setMode('lado')}>Pizarra a un lado</Button>
        <Button variant="ghost" onClick={() => openBoardWindow(problemId)}>Pizarra en otra ventana ↗</Button>
      </span>
    );
  if (mode === 'lado')
    return (
      <aside className="board-dock panel enter" aria-label="Pizarra a un lado">
        {head}
        <BoardCanvas id={problemId} />
        <Link to="/pizarras" className="small muted">Todas tus pizarras →</Link>
      </aside>
    );
  return (
    <Panel className="enter">
      {head}
      <BoardCanvas id={problemId} />
    </Panel>
  );
}
