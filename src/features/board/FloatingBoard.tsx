import { useLocation } from 'react-router-dom';
import { Board } from './Board';
import { boardForPath, boardTarget } from './target';

/** Botón de pizarra en todas las páginas, ligado a lo que estás viendo (lección, problema, guiada…) o la libre. */
export function FloatingBoard() {
  const { pathname } = useLocation();
  const id = boardForPath(pathname);
  return (
    <div className="board-fab" title={`Pizarra: ${boardTarget(id).title}`}>
      <Board key={id} problemId={id} floating />
    </div>
  );
}
