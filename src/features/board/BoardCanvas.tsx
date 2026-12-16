import { useCallback, useEffect, useRef, useState, type PointerEvent } from 'react';
import { Button } from '@/ui/primitives/Button';
import { Seg } from '@/ui/primitives/Seg';
import { boardKey } from './store';
import './board.css';

const COLORS = ['#ece6d4', '#ffd166', '#8be08b', '#ff6b6b'];
const W = 1200, H = 720; // resolución fija: se escala con CSS y el dibujo no se deforma al cambiar de pantalla
type Tool = 'lapiz' | 'recta' | 'circulo';
type Grid = 'nada' | 'cuadricula' | 'ejes';
type Pt = [number, number];

/**
 * Superficie de la pizarra: lápiz, regla (recta exacta) y compás (circunferencia desde el centro).
 * El fondo (cuadrícula o ejes) es CSS: no se guarda y la goma no lo borra. Si la misma pizarra está abierta
 * en otra ventana, el evento `storage` trae lo que se dibujó allá.
 */
export function BoardCanvas({ id, fit = false }: { id: string; fit?: boolean }) {
  const [color, setColor] = useState(COLORS[0]);
  const [erase, setErase] = useState(false);
  const [tool, setTool] = useState<Tool>('lapiz');
  const [grid, setGrid] = useState<Grid>('nada');
  const canvas = useRef<HTMLCanvasElement>(null);
  const last = useRef<Pt | null>(null);
  const from = useRef<{ p: Pt; before: ImageData } | null>(null); // inicio de la recta o el compás

  const load = useCallback((png: string | null) => {
    const ctx = canvas.current?.getContext('2d');
    if (!ctx) return;
    ctx.clearRect(0, 0, W, H);
    if (!png) return;
    const img = new Image();
    img.onload = () => {
      ctx.clearRect(0, 0, W, H);
      ctx.drawImage(img, 0, 0);
    };
    img.src = png;
  }, []);
  useEffect(() => {
    load(localStorage.getItem(boardKey(id)));
    const sync = (e: StorageEvent) => e.key === boardKey(id) && !last.current && !from.current && load(e.newValue);
    window.addEventListener('storage', sync); // solo llega de OTRAS ventanas: la propia no se recarga
    return () => window.removeEventListener('storage', sync);
  }, [id, load]);

  const at = (e: PointerEvent<HTMLCanvasElement>): Pt => {
    const r = e.currentTarget.getBoundingClientRect();
    return [((e.clientX - r.left) / r.width) * W, ((e.clientY - r.top) / r.height) * H];
  };
  const pen = () => {
    const ctx = canvas.current!.getContext('2d')!;
    ctx.globalCompositeOperation = erase ? 'destination-out' : 'source-over';
    ctx.strokeStyle = color;
    ctx.lineWidth = erase ? 36 : 5;
    ctx.lineCap = 'round';
    return ctx;
  };
  const down = (e: PointerEvent<HTMLCanvasElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    const p = at(e);
    if (tool === 'lapiz' || erase) last.current = p;
    else from.current = { p, before: canvas.current!.getContext('2d')!.getImageData(0, 0, W, H) };
  };
  const move = (e: PointerEvent<HTMLCanvasElement>) => {
    const p = at(e);
    if (from.current) {
      // Vista previa: se vuelve al dibujo de antes y se traza la figura hasta el puntero.
      const ctx = pen(), [x, y] = from.current.p;
      ctx.putImageData(from.current.before, 0, 0);
      ctx.beginPath();
      if (tool === 'recta') {
        ctx.moveTo(x, y);
        ctx.lineTo(...p);
      } else {
        ctx.arc(x, y, Math.hypot(p[0] - x, p[1] - y), 0, 2 * Math.PI);
        ctx.fillStyle = color;
        ctx.fillRect(x - 4, y - 4, 8, 8); // el centro queda marcado
      }
      ctx.stroke();
      return;
    }
    if (!last.current) return;
    const ctx = pen();
    ctx.beginPath();
    ctx.moveTo(...last.current);
    ctx.lineTo(...p);
    ctx.stroke();
    last.current = p;
  };
  const save = () => {
    last.current = from.current = null;
    try {
      localStorage.setItem(boardKey(id), canvas.current!.toDataURL('image/png'));
    } catch {
      /* sin espacio: el dibujo sigue en pantalla, solo no se guarda */
    }
  };
  const clear = () => {
    canvas.current?.getContext('2d')?.clearRect(0, 0, W, H);
    localStorage.removeItem(boardKey(id));
  };

  return (
    <>
      <div className="row small">
        <Seg name={`tool-${id}`} value={erase ? null : tool} onChange={(t) => { setTool(t); setErase(false); }}
          options={[['lapiz', 'Lápiz'], ['recta', 'Regla'], ['circulo', 'Compás']]} />
        <Seg name={`grid-${id}`} value={grid} onChange={setGrid}
          options={[['nada', 'Liso'], ['cuadricula', 'Cuadrícula'], ['ejes', 'Ejes']]} />
      </div>
      <canvas ref={canvas} className={`board board--${grid} ${fit ? 'board--fit' : ''}`} width={W} height={H} aria-label="Pizarra para dibujar"
        onPointerDown={down} onPointerMove={move} onPointerUp={save} onPointerCancel={save} />
      <div className="row">
        {COLORS.map((c) => (
          <button key={c} type="button" className={`board-color ${!erase && c === color ? 'board-color--on' : ''}`} style={{ background: c }}
            aria-label={`Color ${c}`} onClick={() => { setColor(c); setErase(false); }} />
        ))}
        <Button variant={erase ? 'primary' : 'ghost'} onClick={() => setErase(!erase)}>Goma</Button>
        <Button variant="ghost" onClick={clear}>Borrar todo</Button>
        <span className="muted small">
          {tool === 'recta' ? 'Arrastra de un punto a otro.' : tool === 'circulo' ? 'Toca el centro y arrastra hasta el radio.' : 'Se guarda sola y entra al respaldo.'}
        </span>
      </div>
    </>
  );
}
