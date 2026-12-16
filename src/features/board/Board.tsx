import { useEffect, useRef, useState, type PointerEvent } from 'react';
import { Button } from '@/ui/primitives/Button';
import { Panel } from '@/ui/primitives/Panel';
import './board.css';

const COLORS = ['#ece6d4', '#ffd166', '#8be08b', '#ff6b6b'];
const W = 1200, H = 720; // resolución fija: se escala con CSS y el dibujo no se deforma al cambiar de pantalla
// shortcut: se guarda en localStorage aparte (no entra al respaldo JSON, pesa demasiado); si hace falta, exportar PNG.
const key = (id: string) => `pizarra:${id}`;

/** Pizarra de borradores por problema: dibujas con el dedo o el mouse y se guarda sola en este dispositivo. */
export function Board({ problemId }: { problemId: string }) {
  const [open, setOpen] = useState(false);
  const [color, setColor] = useState(COLORS[0]);
  const [erase, setErase] = useState(false);
  const canvas = useRef<HTMLCanvasElement>(null);
  const last = useRef<[number, number] | null>(null);

  useEffect(() => {
    const saved = localStorage.getItem(key(problemId));
    if (!open || !saved) return;
    const img = new Image();
    img.onload = () => canvas.current?.getContext('2d')?.drawImage(img, 0, 0);
    img.src = saved;
  }, [open, problemId]);

  const at = (e: PointerEvent<HTMLCanvasElement>): [number, number] => {
    const r = e.currentTarget.getBoundingClientRect();
    return [((e.clientX - r.left) / r.width) * W, ((e.clientY - r.top) / r.height) * H];
  };
  const draw = (e: PointerEvent<HTMLCanvasElement>) => {
    const ctx = canvas.current?.getContext('2d'), p = at(e);
    if (!ctx || !last.current) return;
    ctx.globalCompositeOperation = erase ? 'destination-out' : 'source-over';
    ctx.strokeStyle = color;
    ctx.lineWidth = erase ? 36 : 5;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(...last.current);
    ctx.lineTo(...p);
    ctx.stroke();
    last.current = p;
  };
  const save = () => {
    last.current = null;
    try {
      localStorage.setItem(key(problemId), canvas.current!.toDataURL('image/png'));
    } catch {
      /* sin espacio: el dibujo sigue en pantalla, solo no se guarda */
    }
  };
  const clear = () => {
    canvas.current?.getContext('2d')?.clearRect(0, 0, W, H);
    localStorage.removeItem(key(problemId));
  };

  if (!open) return <Button variant="ghost" className="board-open" onClick={() => setOpen(true)}>Pizarra</Button>;
  return (
    <Panel className="enter">
      <div className="row between">
        <strong>Pizarra</strong>
        <Button variant="ghost" onClick={() => setOpen(false)}>Cerrar</Button>
      </div>
      <canvas ref={canvas} className="board" width={W} height={H} aria-label="Pizarra para dibujar"
        onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); last.current = at(e); }}
        onPointerMove={draw} onPointerUp={save} onPointerCancel={save} />
      <div className="row">
        {COLORS.map((c) => (
          <button key={c} type="button" className={`board-color ${!erase && c === color ? 'board-color--on' : ''}`} style={{ background: c }}
            aria-label={`Color ${c}`} onClick={() => { setColor(c); setErase(false); }} />
        ))}
        <Button variant={erase ? 'primary' : 'ghost'} onClick={() => setErase(!erase)}>Goma</Button>
        <Button variant="ghost" onClick={clear}>Borrar todo</Button>
        <span className="muted small">Se guarda sola en este dispositivo (no entra al respaldo).</span>
      </div>
    </Panel>
  );
}
